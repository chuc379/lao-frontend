"use client";
import { useAuth } from "@/lib/useAuth";
import { AuthForm } from "@/components/AuthForm";
import { Dashboard } from "@/components/Dashboard";

export default function Home() {
  const { player, mounted, login, logout, updatePlayer } = useAuth();

  // Chờ client mount xong mới render để tránh hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!player) {
    return <AuthForm onSuccess={login} />;
  }

  return (
    <Dashboard
      player={player}
      onLogout={logout}
      onLevelUp={(newLevel) => updatePlayer({ level: newLevel })}
    />
  );
}
