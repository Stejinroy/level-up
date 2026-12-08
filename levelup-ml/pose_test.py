import cv2
import mediapipe as mp

BaseOptions = mp.tasks.BaseOptions
PoseLandmarker = mp.tasks.vision.PoseLandmarker
PoseLandmarkerOptions = mp.tasks.vision.PoseLandmarkerOptions
VisionRunningMode = mp.tasks.vision.RunningMode

options = PoseLandmarkerOptions(
    base_options=BaseOptions(
        model_asset_path="pose_landmarker_lite.task"
    ),
    running_mode=VisionRunningMode.IMAGE
)

image = cv2.imread("test.jpg")

if image is None:
    print("Image not found!")
else:
    rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    mp_image = mp.Image(
        image_format=mp.ImageFormat.SRGB,
        data=rgb
    )

    with PoseLandmarker.create_from_options(options) as landmarker:
        result = landmarker.detect(mp_image)

        if result.pose_landmarks:
            print("Human body detected!")
            print("Landmarks detected:", len(result.pose_landmarks[0]))

            for landmark in result.pose_landmarks[0]:
                print(round(landmark.x, 3), round(landmark.y, 3))

            for connection in mp.tasks.vision.PoseLandmarksConnections.POSE_LANDMARKS:
                start = result.pose_landmarks[0][connection.start]
                end = result.pose_landmarks[0][connection.end]

                h, w, _ = image.shape
                cv2.line(
                    image,
                    (int(start.x * w), int(start.y * h)),
                    (int(end.x * w), int(end.y * h)),
                    (0, 255, 0), 2
                )

            cv2.imshow("Pose Detection", image)
            cv2.waitKey(0)
            cv2.destroyAllWindows()
        else:
            print("No human body detected!")