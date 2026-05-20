"use client";
import { PlayerProfile } from "@/lib/api";

interface PlayerHeaderProps {
  player: PlayerProfile;
  onLogout: () => void;
}

export function PlayerHeader({ player, onLogout }: PlayerHeaderProps) {
  const xpToNext = 100 - (player.xp % 100);
  const xpPct = (player.xp % 100);

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-slate-900/80 border-b border-white/10 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
          {player.username[0]?.toUpperCase()}
        </div>

        <div>
          <p className="text-white font-semibold text-sm">{player.username}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-indigo-400 font-medium">Lv.{player.level}</span>
            <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full transition-all"
                style={{ width: `${xpPct}%` }}
              />
            </div>
            <span className="text-xs text-slate-500">{xpToNext} XP</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-orange-400">
          <span className="text-lg">🔥</span>
          <span className="text-sm font-semibold">{player.streak}</span>
        </div>
        <button
          onClick={onLogout}
          className="text-xs text-slate-400 hover:text-white transition px-3 py-1.5 rounded-lg hover:bg-white/10"
        >
          Đăng xuất
        </button>
      </div>
    </div>
  );
}
