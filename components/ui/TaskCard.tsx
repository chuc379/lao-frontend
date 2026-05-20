import { Task } from "@/lib/api";
import { levelBadgeColor } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  index: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onJump?: (i: number) => void;
  hideText?: boolean;
}

export function TaskCard({ task, index, total, onPrev, onNext, onJump, hideText }: TaskCardProps) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${levelBadgeColor(task.level)}`}>
          {task.level}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-400">{index + 1} / {total}</span>
          {onJump && (
            <input
              type="number"
              min={1}
              max={total}
              value={index + 1}
              onChange={(e) => {
                const v = parseInt(e.target.value) - 1;
                if (!isNaN(v) && v >= 0 && v < total) onJump(v);
              }}
              className="w-16 text-center text-xs bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          )}
        </div>
      </div>

      <div className="text-center space-y-2">
        {hideText ? (
          <p className="text-4xl font-bold text-slate-500 tracking-wide select-none">???</p>
        ) : (
          <p className="text-4xl font-bold text-white tracking-wide">{task.display_text ?? task.target_text}</p>
        )}
        {!hideText && <p className="text-slate-400 text-sm">{task.meaning_vi}</p>}
        <p className="text-xs text-slate-500 font-mono">{task.task_id}</p>
      </div>

      <div className="flex justify-between pt-2">
        <button
          onClick={onPrev}
          disabled={index === 0}
          className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-sm disabled:opacity-30 transition"
        >
          ← Trước
        </button>
        <button
          onClick={onNext}
          disabled={index === total - 1}
          className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-sm disabled:opacity-30 transition"
        >
          Tiếp →
        </button>
      </div>
    </div>
  );
}
