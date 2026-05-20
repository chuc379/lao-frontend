"use client";
import { useRecorder } from "@/lib/useRecorder";
import { Button } from "@/components/ui/Button";

interface RecorderButtonProps {
  onRecordingComplete: (blob: Blob) => void;
  disabled?: boolean;
}

export function RecorderButton({ onRecordingComplete, disabled }: RecorderButtonProps) {
  const { state, audioBlob, start, stop, reset } = useRecorder();

  const handleStop = () => {
    stop();
  };

  const handleSubmit = () => {
    if (audioBlob) {
      onRecordingComplete(audioBlob);
      // Không reset ngay — để Game1Panel giữ blob và hiện 2 nút
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Visualizer ring */}
      <div className="relative">
        <div
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
            state === "recording"
              ? "bg-red-500/20 ring-4 ring-red-500 animate-pulse"
              : "bg-white/5 ring-2 ring-white/20"
          }`}
        >
          <span className="text-3xl">{state === "recording" ? "🔴" : "🎙️"}</span>
        </div>
        {state === "recording" && (
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-xs text-red-400 font-medium whitespace-nowrap">
            Đang ghi...
          </span>
        )}
      </div>

      <div className="flex gap-3">
        {state === "idle" && (
          <Button onClick={start} disabled={disabled} variant="danger" size="md">
            Bắt đầu ghi âm
          </Button>
        )}

        {state === "recording" && (
          <Button onClick={handleStop} variant="ghost" size="md">
            ⏹ Dừng ghi
          </Button>
        )}

        {state === "stopped" && audioBlob && (
          <>
            <Button onClick={reset} variant="ghost" size="sm">
              Ghi lại
            </Button>
            <Button onClick={handleSubmit} variant="success" size="md">
              🚀 Nộp bài
            </Button>
          </>
        )}
      </div>

      {state === "stopped" && audioBlob && (
        <audio
          src={URL.createObjectURL(audioBlob)}
          controls
          className="w-full max-w-xs h-8 opacity-70"
        />
      )}
    </div>
  );
}
