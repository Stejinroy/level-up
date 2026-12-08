import cv2
import mediapipe as mp
import numpy as np

image = cv2.imread("test.jpg")

BaseOptions = mp.tasks.BaseOptions
PoseLandmarker = mp.tasks.vision.PoseLandmarker
Options = mp.tasks.vision.PoseLandmarkerOptions

def calculate_angle(a, b, c):
    a = np.array(a)
    b = np.array(b)
    c = np.array(c)

    radians = np.arctan2(c[1]-b[1], c[0]-b[0]) - \
              np.arctan2(a[1]-b[1], a[0]-b[0])

    angle = abs(radians * 180.0 / np.pi)

    if angle > 180:
        angle = 360 - angle

    return round(angle, 2)

options = Options(
    base_options=BaseOptions(
        model_asset_path="pose_landmarker_lite.task"
    )
)

with PoseLandmarker.create_from_options(options) as landmarker:

    rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    mp_image = mp.Image(
        image_format=mp.ImageFormat.SRGB,
        data=rgb
    )

    result = landmarker.detect(mp_image)

    if result.pose_landmarks:
        landmarks = result.pose_landmarks[0]

        h, w, _ = image.shape

        for hip, knee, ankle, side in [
            (23, 25, 27, "Left"),
            (24, 26, 28, "Right")
        ]:
            a = (landmarks[hip].x * w, landmarks[hip].y * h)
            b = (landmarks[knee].x * w, landmarks[knee].y * h)
            c = (landmarks[ankle].x * w, landmarks[ankle].y * h)

            angle = calculate_angle(a, b, c)

            print(f"{side} knee angle: {angle} degrees")

            cv2.putText(
                image,
                f"{angle} deg",
                (int(b[0]), int(b[1])),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.8,
                (0, 255, 0),
                2
            )

        cv2.imshow("Knee Angle Detection", image)
        cv2.waitKey(0)
        cv2.destroyAllWindows()

    else:
        print("No body detected!")