import base64
import json
import os
import shutil
import tempfile

from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from squat_analyze import analyze, BASE_DIR

SAMPLE = os.path.join(
    BASE_DIR, "dataset", "Dataset Subject-wise", "subject_001",
    "squat", "good", "side", "subject_001_squat_good_side.mp4")
OUT_PREFIX = os.path.join(BASE_DIR, "api_out")
CACHE = os.path.join(BASE_DIR, "last_result.json")

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"],
                   allow_methods=["*"], allow_headers=["*"])


def to_data_url(path, mime):
    if not os.path.exists(path):
        return None
    with open(path, "rb") as f:
        return f"data:{mime};base64," + base64.b64encode(f.read()).decode()


def run(video_path):
    result = analyze(video_path, OUT_PREFIX)
    if "error" in result:
        return result
    result["chart_image"] = to_data_url(OUT_PREFIX + "_chart.png", "image/png")
    result["keyframe_image"] = to_data_url(OUT_PREFIX + "_deepest.jpg", "image/jpeg")
    result["angle_series"] = result["angle_series"][::2]
    with open(CACHE, "w") as f:
        json.dump(result, f)
    return result


@app.get("/health")
def health():
    return {"ok": True}


@app.get("/analyze/sample")
def analyze_sample():
    if not os.path.exists(SAMPLE):
        return {"error": "Sample video not found on the server"}
    return run(SAMPLE)


@app.get("/last")
def last():
    if not os.path.exists(CACHE):
        return {"error": "No cached result yet"}
    with open(CACHE) as f:
        return json.load(f)


@app.post("/analyze")
def analyze_upload(file: UploadFile = File(...)):
    tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".mp4")
    shutil.copyfileobj(file.file, tmp)
    tmp.close()
    try:
        return run(tmp.name)
    finally:
        os.remove(tmp.name)