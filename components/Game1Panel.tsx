"use client";
import { useState, useEffect } from "react";
import { getGame1Tasks, submitGame1, submitGame1Only, Task, Game1Result, PlayerProfile } from "@/lib/api";
import { TaskCard } from "@/components/ui/TaskCard";
import { RecorderButton } from "@/components/RecorderButton";
import { ScoreDisplay } from "@/components/ui/ScoreDisplay";
import { Card } from "@/components/ui/Card";

interface Game1PanelProps {
  player: PlayerProfile;
  onLevelUp: (newLevel: number) => void;
}

export function Game1Panel({ player, onLevelUp }: Game1PanelProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<Game1Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingMode, setLoadingMode] = useState<"evaluate" | "save" | null>(null);
  const [error, setError] = useState("");
  const [pendingBlob, setPendingBlob] = useState<Blob | null>(null);

  useEffect(() => {
    getGame1Tasks().then((r) => setTasks(r.tasks)).catch(() => setError("Không tải được danh sách bài"));
  }, []);

  // RecorderButton gọi callback này khi có audio — lưu blob chờ user chọn mode
  const handleRecordingComplete = (blob: Blob) => {
    setPendingBlob(blob);
    setResult(null);
    setError("");
  };

  const handleSubmit = async (mode: "evaluate" | "save") => {
    if (!pendingBlob) return;

    setLoading(true);
    setLoadingMode(mode);
    setResult(null);
    setError("");

    try {
      const res = mode === "evaluate"
        ? await submitGame1(player.player_id, index, pendingBlob)
        : await submitGame1Only(player.player_id, index, pendingBlob);

      setResult(res);
      setPendingBlob(null);
      if (res.new_level > player.level) onLevelUp(res.new_level);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Lỗi nộp bài");
    } finally {
      setLoading(false);
      setLoadingMode(null);
    }
  };
  useEffect(() => {
  if (!result) return;

  // Chỉ tự động nhảy câu nếu chưa phải là câu cuối cùng
  if (index < tasks.length - 1) {
    const timer = setTimeout(() => {
      setIndex((i) => i + 1);
      setResult(null);
      setPendingBlob(null);
      setError("");
    }, 3000); // Chờ 3 giây để user xem điểm số từ Gemini AI trước khi nhảy câu

    return () => clearTimeout(timer);
  } else {
    // Nếu là câu cuối cùng trong danh sách
    const timer = setTimeout(() => {
      alert("🎉 Chúc mừng bạn đã hoàn thành câu hỏi cuối cùng của phần Phát âm chuẩn!");
    }, 500);
    return () => clearTimeout(timer);
  }
}, [result, index, tasks.length]);

  if (!tasks.length) {
    return (
      <div className="flex items-center justify-center h-64 text-slate-400">
        {error || "Đang tải bài học..."}
      </div>
    );
  }

  const task = tasks[index];

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-white">🎙️ Phát âm chuẩn</h2>
        <p className="text-slate-400 text-sm">Đọc to câu tiếng Lào bên dưới</p>
      </div>

      <TaskCard
        task={task}
        index={index}
        total={tasks.length}
        onPrev={() => { setIndex((i) => i - 1); setResult(null); setPendingBlob(null); }}
        onNext={() => { setIndex((i) => i + 1); setResult(null); setPendingBlob(null); }}
        onJump={(i) => { setIndex(i); setResult(null); setPendingBlob(null); }}
      />

      <Card glass className="p-6 space-y-4">
        <RecorderButton onRecordingComplete={handleRecordingComplete} disabled={loading} />

        {/* 2 nút submit — chỉ hiện sau khi có recording */}
        {pendingBlob && !loading && (
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => handleSubmit("save")}
              className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 transition"
            >
              <span className="text-lg">💾</span>
              <span className="text-sm font-semibold">Nộp bài</span>
              <span className="text-xs text-emerald-400/70">Lưu nhanh, không chấm điểm</span>
            </button>

            <button
              onClick={() => handleSubmit("evaluate")}
              className="flex flex-col items-center gap-1 px-4 py-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-300 transition"
            >
              <span className="text-lg">🤖</span>
              <span className="text-sm font-semibold">Nộp & Đánh giá</span>
              <span className="text-xs text-indigo-400/70">Gemini AI chấm điểm</span>
            </button>
          </div>
        )}

        {loading && (
          <p className="text-center text-sm text-indigo-400 animate-pulse">
            {loadingMode === "evaluate"
              ? "⏳ Đang phân tích qua Gemini AI..."
              : "💾 Đang lưu bài..."}
          </p>
        )}
      </Card>

      {error && (
        <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
          ❌ {error}
        </p>
      )}

      {result && (
        result.evaluated ? (
          <ScoreDisplay
            score={result.score}
            newLevel={result.new_level}
            recognizedText={result.recognized_text ?? undefined}
            targetText={result.target_text}
          />
        ) : (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
            <p className="text-emerald-400 font-semibold">✅ Đã lưu thành công!</p>
            <p className="text-slate-400 text-sm mt-1">Cảm ơn bạn đã đóng góp dữ liệu tiếng Lào</p>
          </div>
        )
      )}
    </div>
  );
}
