import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  glass?: boolean;
}

export function Card({ children, className, glass }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border",
        glass
          ? "bg-white/5 border-white/10 backdrop-blur-sm"
          : "bg-slate-800/60 border-slate-700/50",
        className
      )}
    >
      {children}
    </div>
  );
}
