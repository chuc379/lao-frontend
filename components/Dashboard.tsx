"use client";
import { useState } from "react";
import { PlayerProfile } from "@/lib/api";
import { PlayerHeader } from "@/components/ui/PlayerHeader";
import { Game1Panel } from "@/components/Game1Panel";
import { Game2Panel } from "@/components/Game2Panel";

type Tab = "game1" | "game2";

interface DashboardProps {
  player: PlayerProfile;
  onLogout: () => void;
  onLevelUp: (newLevel: number) => void;
}

export function Dashboard({ player, onLogout, onLevelUp }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>("game1");

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "game1", label: "Phát âm chuẩn", icon: "🎙️" },
    { id: "game2", label: "Luyện nghe viết", icon: "👂" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 flex flex-col">
      <PlayerHeader player={player} onLogout={onLogout} />

      {/* Tab bar */}
      <div className="flex gap-1 px-4 pt-4 max-w-2xl mx-auto w-full">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <main className="flex-1 px-4 py-6 max-w-2xl mx-auto w-full">
        {activeTab === "game1" && (
          <Game1Panel player={player} onLevelUp={onLevelUp} />
        )}
        {activeTab === "game2" && (
          <Game2Panel player={player} onLevelUp={onLevelUp} />
        )}
      </main>
    </div>
  );
}
