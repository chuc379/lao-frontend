"use client";
import { useState, useEffect } from "react";
import { PlayerProfile } from "./api";

const STORAGE_KEY = "lao_player";

export function useAuth() {
  const [player, setPlayer] = useState<PlayerProfile | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setPlayer(JSON.parse(stored));
  }, []);

  const login = (profile: PlayerProfile) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    setPlayer(profile);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPlayer(null);
  };

  const updatePlayer = (updated: Partial<PlayerProfile>) => {
    if (!player) return;
    const next = { ...player, ...updated };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setPlayer(next);
  };

  return { player, mounted, login, logout, updatePlayer };
}
