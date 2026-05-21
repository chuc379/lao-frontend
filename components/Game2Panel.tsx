"use client";
import { useState, useEffect, useRef } from "react";
import { getGame2Tasks, submitGame2, Task, Game2Result, PlayerProfile, getApiBase } from "@/lib/api";
import { TaskCard } from "@/components/ui/TaskCard";
import { ScoreDisplay } from "@/components/ui/ScoreDisplay";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

interface Game2PanelProps {
  player: PlayerProfile;
  onLevelUp: (newLevel: number) => void;
}

export function Game2Panel({ player, onLevelUp }: Game2PanelProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [index, setIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [result, setResult] = useState<Game2Result | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [error, setError] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    getGame2Tasks().then((r) => setTasks(r.tasks)).catch(() => setError("Không tải được danh sách bài"));
  }, []);

  const handleChangeTask = (newIndex: number) => {
    setIndex(newIndex);
    setResult(null);
    setTypedText("");
    setAudioUrl(null);
    setError("");
    if (audioRef.current) audioRef.current.pause();
  };

  const handlePlayAudio = async () => {
    setLoadingAudio(true);
    setError("");
    try {
      // Dùng BASE_URL từ api.ts — tự động trỏ đúng HF Space hay local
      const url = `${getApiBase()}/api/game2/audio/${index}`;
      setAudioUrl(url);
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          audioRef.current.play().catch(() => {});
        }
      }, 100);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Lỗi tải âm thanh");
    } finally {
      setLoadingAudio(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedText.trim()) return;
    setLoadingSubmit(true);
    setResult(null);
    setError("");
    try {
      const res = await submitGame2(player.player_id, index, typedText);
      setResult(res);
      if (res.new_level > player.level) onLevelUp(res.new_level);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Lỗi nộp bài");
    } finally {
      setLoadingSubmit(false);
    }
  };
  useEffect(() => {
  if (!result) return;

  // Chỉ tự động nhảy câu nếu chưa phải là câu cuối cùng
  if (index < tasks.length - 1) {
    const timer = setTimeout(() => {
      // Gọi lại logic chuyển câu tương tự hàm handleChangeTask nhưng tăng index lên 1
      setIndex((i) => i + 1);
      setResult(null);
      setTypedText("");
      setAudioUrl(null);
      setError("");
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }, 2500); // Nghe viết có thể chuyển nhanh hơn (2.5 giây) vì UI hiển thị điểm ngắn gọn hơn

    return () => clearTimeout(timer);
  } else {
    const timer = setTimeout(() => {
      alert("🎉 Chúc mừng bạn đã hoàn thành câu hỏi cuối cùng của phần Nghe viết!");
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
        <h2 className="text-xl font-bold text-white">👂 Luyện nghe viết</h2>
        <p className="text-slate-400 text-sm">Nghe âm thanh và điền lại chữ tiếng Lào</p>
      </div>

      <TaskCard
        task={task}
        index={index}
        total={tasks.length}
        onPrev={() => handleChangeTask(index - 1)}
        onNext={() => handleChangeTask(index + 1)}
        onJump={(i) => handleChangeTask(i)}
        hideText
      />

      {/* Audio player */}
      <Card glass className="p-6 space-y-4">
        <div className="flex flex-col items-center gap-4">
          <Button
            onClick={handlePlayAudio}
            loading={loadingAudio}
            variant="ghost"
            size="lg"
            className="w-full"
          >
            🔊 Phát âm thanh mẫu
          </Button>

          {audioUrl && (
            <audio
              ref={audioRef}
              src={audioUrl}
              controls
              className="w-full h-10"
            />
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            label="Điền chữ tiếng Lào bạn nghe được"
            placeholder="ສະບາຍດີ..."
            value={typedText}
            onChange={(e) => setTypedText(e.target.value)}
            className="text-lg text-center"
          />
          <Button
            type="submit"
            loading={loadingSubmit}
            variant="success"
            size="lg"
            className="w-full"
            disabled={!typedText.trim()}
          >
            🚀 Nộp kết quả
          </Button>
        </form>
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
          targetText={result.target_text}
        />
      )}
    </div>
  );
}
