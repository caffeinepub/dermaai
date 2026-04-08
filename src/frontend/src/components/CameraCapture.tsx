import { Button } from "@/components/ui/button";
import {
  Camera,
  CameraOff,
  FlipHorizontal,
  Loader2,
  RefreshCw,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  onClose: () => void;
}

type CameraStatus = "idle" | "starting" | "active" | "error" | "unsupported";

export function CameraCapture({ onCapture, onClose }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState<CameraStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [facingMode, setFacingMode] = useState<"user" | "environment">(
    "environment",
  );

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
    }
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  }, []);

  const startCamera = useCallback(
    async (facing: "user" | "environment" = facingMode) => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setStatus("unsupported");
        return;
      }
      setStatus("starting");
      setErrorMsg("");
      try {
        stopStream();
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: facing,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setStatus("active");
      } catch (err) {
        const e = err as Error;
        setErrorMsg(
          e.name === "NotAllowedError"
            ? "Camera access was denied. Please allow camera access in your browser settings."
            : e.name === "NotFoundError"
              ? "No camera found on this device."
              : `Camera error: ${e.message}`,
        );
        setStatus("error");
      }
    },
    [facingMode, stopStream],
  );

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], "skin-photo.jpg", { type: "image/jpeg" });
        stopStream();
        onCapture(file);
      },
      "image/jpeg",
      0.92,
    );
  };

  const handleSwitch = async () => {
    const next = facingMode === "environment" ? "user" : "environment";
    setFacingMode(next);
    await startCamera(next);
  };

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, [stopStream]);

  if (status === "unsupported") {
    return (
      <div className="card-bordered flex flex-col items-center gap-4 py-10 text-center">
        <CameraOff className="w-12 h-12 text-muted-foreground" />
        <div>
          <p className="font-medium text-foreground">Camera Not Available</p>
          <p className="text-sm text-muted-foreground mt-1">
            Your device or browser doesn't support camera access. Please upload
            a photo instead.
          </p>
        </div>
        <Button variant="outline" onClick={onClose}>
          Use Upload Instead
        </Button>
      </div>
    );
  }

  return (
    <div className="card-bordered p-0 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Camera</span>
        </div>
        <button
          type="button"
          aria-label="Close camera"
          onClick={() => {
            stopStream();
            onClose();
          }}
          className="p-1.5 rounded-full hover:bg-muted transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      {/* Video preview */}
      <div
        className="relative w-full bg-foreground/5"
        style={{ aspectRatio: "4/3", minHeight: 240 }}
      >
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          ref={videoRef}
          playsInline
          muted
          className="w-full h-full object-cover"
          style={{ display: status === "active" ? "block" : "none" }}
        />
        <canvas ref={canvasRef} className="hidden" />

        {status === "idle" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <Camera className="w-12 h-12 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">Camera not started</p>
          </div>
        )}

        {status === "starting" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/80">
            <Loader2 className="w-10 h-10 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground">Starting camera…</p>
          </div>
        )}

        {status === "error" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center bg-background/90">
            <CameraOff className="w-10 h-10 text-destructive" />
            <div>
              <p className="font-medium text-foreground text-sm">
                Camera Error
              </p>
              <p className="text-xs text-muted-foreground mt-1">{errorMsg}</p>
            </div>
            <Button size="sm" variant="outline" onClick={() => startCamera()}>
              <RefreshCw className="w-4 h-4 mr-1.5" /> Try Again
            </Button>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="p-4 flex flex-col gap-3 bg-card">
        {status !== "active" && status !== "error" && (
          <Button
            className="w-full btn-lg"
            onClick={() => startCamera()}
            disabled={status === "starting"}
            data-ocid="start-camera-btn"
          >
            {status === "starting" ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Starting…
              </>
            ) : (
              <>
                <Camera className="w-5 h-5 mr-2" /> Start Camera
              </>
            )}
          </Button>
        )}

        {status === "active" && (
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleSwitch}
              aria-label="Switch camera"
              data-ocid="switch-camera-btn"
            >
              <FlipHorizontal className="w-4 h-4 mr-1.5" /> Flip
            </Button>
            <Button
              className="flex-[2] btn-lg"
              onClick={handleCapture}
              data-ocid="capture-photo-btn"
            >
              <Camera className="w-5 h-5 mr-2" /> Take Photo
            </Button>
          </div>
        )}

        <p className="text-xs text-muted-foreground text-center">
          Point camera at the affected skin area in good lighting
        </p>
      </div>
    </div>
  );
}
