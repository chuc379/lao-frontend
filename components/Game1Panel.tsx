"use client";
import { useState, useEffect } from "react";
import { getGame1Tasks, submitGame1, Task, Game1Result, PlayerProfile } from "@/lib/api";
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
  const [error, setError] = useState("");

  useEffect(() => {
    getGame1Tasks().then((r) => setTasks(r.tasks)).catch(() => setError("Không tải được danh sách bài"));
  }, []);

  const handleRecordingComplete = async (blob: Blob) => {
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const res = await submitGame1(player.player_id, index, blob);
      setResult(res);
      if (res.new_level > player.level) onLevelUp(res.new_level);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Lỗi nộp bài");
    } finally {
      setLoading(false);
    }
  };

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
        onPrev={() => { setIndex((i) => i - 1); setResult(null); }}
        onNext={() => { setIndex((i) => i + 1); setResult(null); }}
        onJump={(i) => { setIndex(i); setResult(null); }}
      />

      <Card glass className="p-6">
        <RecorderButton onRecordingComplete={handleRecordingComplete} disabled={loading} />
        {loading && (
          <p className="text-center text-sm text-indigo-400 mt-4 animate-pulse">
            ⏳ Đang phân tích giọng nói qua Gemini AI...
          </p>
        )}
      </Card>

      {error && (
        <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
          ❌ {error}
        </p>
      )}

      {result && (
        <ScoreDisplay
          score={result.score}
          newLevel={result.new_level}
          recognizedText={result.recognized_text}
          targetText={result.target_text}
        />
      )}
    </div>
  );
}
