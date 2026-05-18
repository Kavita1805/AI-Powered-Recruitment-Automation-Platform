import { useEffect, useRef } from "react";

export default function CameraPreview({ enabled }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      videoRef.current.srcObject = stream;
    });

    return () => {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      }
    };
  }, [enabled]);

  return (
    <video
      ref={videoRef}
      autoPlay
      muted
      style={{ width: 220, borderRadius: 10 }}
    />
  );
}
