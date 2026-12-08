import os
import sys
import json
import cv2
import numpy as np
import mediapipe as mp
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL = os.path.join(BASE_DIR, "pose_landmarker_lite.task")

DOWN_ANGLE = 110    # a dip counts as a squat rep if the knee goes below this
GOOD_DEPTH = 100    # a good rep reaches this angle or lower
PROMINENCE = 25     # a dip must be at least this many degrees below its surroundings
MIN_GAP = 6         # minimum samples between two reps
FRAME_STEP = 3      # process every 3rd frame for speed
MAX_WIDTH = 640     # resize frames for speed

# MediaPipe landmark indices
L = dict(hip=23, knee=25, ankle=27)
R = dict(hip=24, knee=26, ankle=28)

POSE_PAIRS = [(11, 12), (11, 23), (12, 24), (23, 24), (23, 25), (25, 27),
              (24, 26), (26, 28), (11, 13), (13, 15), (12, 14), (14, 16)]


def angle(a, b, c):
    a, b, c = np.array(a), np.array(b), np.array(c)
    ba, bc = a - b, c - b
    cos = np.dot(ba, bc) / (np.linalg.norm(ba) * np.linalg.norm(bc) + 1e-9)
    return float(np.degrees(np.arccos(np.clip(cos, -1, 1))))


def smooth(x, k=5):
    x = np.array(x, dtype=float)
    pad = np.pad(x, (k // 2, k // 2), mode="edge")
    return np.convolve(pad, np.ones(k) / k, mode="valid")


def median_filter(x, k=7):
    x = np.array(x, dtype=float)
    pad = np.pad(x, (k // 2, k // 2), mode="edge")
    return np.array([np.median(pad[i:i + k]) for i in range(len(x))])


def resize(frame):
    h, w = frame.shape[:2]
    if w > MAX_WIDTH:
        scale = MAX_WIDTH / w
        frame = cv2.resize(frame, (MAX_WIDTH, int(h * scale)))
    return frame


def find_dips(a, prominence, min_gap):
    """Indices of local minima that drop at least `prominence` below both sides."""
    n = len(a)
    cands = []
    for i in range(1, n - 1):
        if a[i] <= a[i - 1] and a[i] <= a[i + 1]:
            left_max = a[i]
            j = i - 1
            while j >= 0 and a[j] >= a[i]:
                left_max = max(left_max, a[j])
                j -= 1
            right_max = a[i]
            j = i + 1
            while j < n and a[j] >= a[i]:
                right_max = max(right_max, a[j])
                j += 1
            if min(left_max, right_max) - a[i] >= prominence:
                cands.append(i)
    # keep the deepest dip when several are close together
    cands.sort(key=lambda i: a[i])
    kept = []
    for i in cands:
        if all(abs(i - k) >= min_gap for k in kept):
            kept.append(i)
    return sorted(kept)


def analyze(video_path, out_prefix="output"):
    opts = vision.PoseLandmarkerOptions(
        base_options=mp_python.BaseOptions(model_asset_path=MODEL),
        running_mode=vision.RunningMode.VIDEO)
    landmarker = vision.PoseLandmarker.create_from_options(opts)

    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        return {"error": "Could not open the video file"}
    fps = cap.get(cv2.CAP_PROP_FPS) or 30

    angles, lms, frame_ids = [], [], []
    side = None
    idx = 0

    while True:
        ok, frame = cap.read()
        if not ok:
            break
        if idx % FRAME_STEP == 0:
            frame = resize(frame)
            rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            img = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
            res = landmarker.detect_for_video(img, int(idx / fps * 1000))
            frame_ids.append(idx)
            if res.pose_landmarks:
                lm = res.pose_landmarks[0]
                if side is None:  # choose the nearer leg once, not per frame
                    side = L if lm[L["knee"]].visibility >= lm[R["knee"]].visibility else R
                vis = min(lm[side[k]].visibility for k in ("hip", "knee", "ankle"))
                if vis < 0.5:
                    angles.append(np.nan)
                    lms.append(None)
                else:
                    h, w = frame.shape[:2]
                    pts = {k: (lm[v].x * w, lm[v].y * h) for k, v in side.items()}
                    angles.append(angle(pts["hip"], pts["knee"], pts["ankle"]))
                    lms.append(lm)
            else:
                angles.append(np.nan)
                lms.append(None)
        idx += 1
    cap.release()

    a = np.array(angles, dtype=float)
    good = ~np.isnan(a)
    if good.sum() < 10:
        return {"error": "Body not detected clearly in enough frames"}
    a[~good] = np.interp(np.flatnonzero(~good), np.flatnonzero(good), a[good])
    a = smooth(median_filter(a))

    # rep counting: each prominent dip that goes deep enough is one rep
    dips = find_dips(a, PROMINENCE, MIN_GAP)
    reps = [{"min_angle": round(float(a[i]), 1), "i": int(i)}
            for i in dips if a[i] < DOWN_ANGLE]

    issues = []
    for n, r in enumerate(reps, 1):
        if r["min_angle"] > GOOD_DEPTH:
            issues.append(f"Rep {n}: shallow depth ({r['min_angle']} deg, aim for {GOOD_DEPTH} or lower)")

    keyframe_path = f"{out_prefix}_deepest.jpg"
    chart_path = f"{out_prefix}_chart.png"

    # annotated image: deepest rep, or the deepest point overall if no rep was found
    if os.path.exists(keyframe_path):
        os.remove(keyframe_path)
    key_i = min(reps, key=lambda r: r["min_angle"])["i"] if reps else int(np.argmin(a))
    cap2 = cv2.VideoCapture(video_path)
    cap2.set(cv2.CAP_PROP_POS_FRAMES, frame_ids[key_i])
    ok, frame = cap2.read()
    cap2.release()
    if ok:
        frame = resize(frame)
        h, w = frame.shape[:2]
        lm = lms[key_i]
        if lm is not None:
            for i, j in POSE_PAIRS:
                cv2.line(frame, (int(lm[i].x * w), int(lm[i].y * h)),
                         (int(lm[j].x * w), int(lm[j].y * h)), (255, 255, 0), 2)
            for p in lm:
                cv2.circle(frame, (int(p.x * w), int(p.y * h)), 4, (0, 255, 0), -1)
        cv2.putText(frame, f"Knee {round(float(a[key_i]), 1)} deg", (20, 40),
                    cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)
        cv2.imwrite(keyframe_path, frame)

    # angle-over-time chart
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
        plt.figure(figsize=(7, 3.5))
        plt.plot(a)
        plt.axhline(DOWN_ANGLE, ls="--", color="orange", label="rep depth threshold")
        for r in reps:
            plt.plot(r["i"], r["min_angle"], "ro")
        plt.xlabel("Frame (sampled)")
        plt.ylabel("Knee angle (deg)")
        plt.title("Knee angle over time (red = counted rep)")
        plt.legend()
        plt.tight_layout()
        plt.savefig(chart_path, dpi=120)
        plt.close()
    except Exception:
        pass

    return {
        "reps": len(reps),
        "min_knee_angles": [r["min_angle"] for r in reps],
        "issues": issues,
        "angle_series": [round(float(x), 1) for x in a],
    }


if __name__ == "__main__":
    video = sys.argv[1]
    prefix = sys.argv[2] if len(sys.argv) > 2 else "output"
    result = analyze(video, prefix)
    print(json.dumps({k: v for k, v in result.items() if k != "angle_series"}, indent=2))
    with open(f"{prefix}_result.json", "w") as f:
        json.dump(result, f)