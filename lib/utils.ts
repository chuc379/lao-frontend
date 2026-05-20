export function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function scoreToStars(score: number): string {
  const count = Math.round(score * 5);
  return "⭐".repeat(Math.max(0, count)) || "❌";
}

export function levelBadgeColor(level: string): string {
  const map: Record<string, string> = {
    Easy: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    Medium: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    Hard: "bg-orange-500/20 text-orange-300 border-orange-500/30",
    Boss: "bg-red-500/20 text-red-300 border-red-500/30",
  };
  return map[level] ?? "bg-slate-500/20 text-slate-300 border-slate-500/30";
}
