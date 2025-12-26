import {
  FaceLandmarker,
  FilesetResolver
} from "@mediapipe/tasks-vision";

#create face landmark maker
const vision = await FilesetResolver.forVisionTasks(
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm"
);

const faceLandmarker = await FaceLandmarker.createFromOptions(vision, {
  baseOptions: {
    modelAssetPath:
      "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"
  },
  runningMode: "VIDEO",
  numFaces: 1
});

#webcam
  const video = document.createElement("video");

const stream = await navigator.mediaDevices.getUserMedia({ video: true });
video.srcObject = stream;
await video.play();

#landmarj detection
function detect() {
  const results = faceLandmarker.detectForVideo(video, performance.now());

  if (results.faceLandmarks.length > 0) {
    const landmarks = results.faceLandmarks[0];
    console.log(landmarks); // raw landmark data
  }

  requestAnimationFrame(detect);
}

detect();

