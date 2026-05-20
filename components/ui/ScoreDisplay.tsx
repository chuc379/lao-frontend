import { scoreToStars } from "@/lib/utils";

interface ScoreDisplayProps {
  score: number;
  newLevel: number;
  recognizedText?: string;
  targetText: string;
}

export function ScoreDisplay({ score, newLevel, recognizedText, targetText }: ScoreDisplayProps) {
  const pct = Math.round(score * 100);
  const color =
    pct >= 80 ? "text-emerald-400" : pct >= 50 ? "text-yellow-400" : "text-red-400";
  const barColor =
    pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="space-y-4 p-4 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center justify-between">
        <span className={`text-3xl font-bold ${color}`}>{pct}%</span>
        <span className="text-xl">{scoreToStars(score)}</span>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {recognizedText && (
        <div className="space-y-1 text-sm">
          <p className="text-slate-400">
            Hệ thống nghe: <span className="text-white font-medium">{recognizedText}</span>
          </p>
          <p className="text-slate-400">
            Đáp án đúng: <span className="text-indigo-300 font-medium">{targetText}</span>
          </p>
        </div>
      )}

      <p className="text-sm text-slate-400">
        Cấp độ hiện tại: <span className="text-white font-semibold">Level {newLevel}</span>
      </p>
    </div>
  );
}
