// Nếu có NEXT_PUBLIC_API_URL (HF Space URL) thì gọi thẳng BE
// Nếu không có thì dùng relative path (Next.js rewrite proxy khi dev local)
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";

// Export để các component cần build URL trực tiếp (vd: audio src)
export function getApiBase(): string {
  return BASE_URL;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Lỗi không xác định");
  }
  return res.json();
}

// Auth
export const loginUser = (email: string, password: string) =>
  request<PlayerProfile>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const registerUser = (email: string, password: string, username: string) =>
  request<{ message: string }>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password, username }),
  });

// Player
export const getPlayer = (playerId: string) =>
  request<PlayerProfile>(`/api/player/${playerId}`);

// Tasks
export const getGame1Tasks = () =>
  request<{ tasks: Task[] }>("/api/tasks/game1");

export const getGame2Tasks = () =>
  request<{ tasks: Task[] }>("/api/tasks/game2");

// Game 1 - submit audio + đánh giá Gemini
export const submitGame1 = async (
  playerId: string,
  taskIndex: number,
  audioBlob: Blob
): Promise<Game1Result> => {
  const form = new FormData();
  form.append("player_id", playerId);
  form.append("task_index", String(taskIndex));
  form.append("audio", audioBlob, "recording.wav");

  const res = await fetch(`${BASE_URL}/api/game1/submit`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Lỗi nộp bài");
  }
  return res.json();
};

// Game 1 - chỉ lưu audio, không đánh giá
export const submitGame1Only = async (
  playerId: string,
  taskIndex: number,
  audioBlob: Blob
): Promise<Game1Result> => {
  const form = new FormData();
  form.append("player_id", playerId);
  form.append("task_index", String(taskIndex));
  form.append("audio", audioBlob, "recording.wav");

  const res = await fetch(`${BASE_URL}/api/game1/submit-only`, {
    method: "POST",
    body: form,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Lỗi nộp bài");
  }
  return res.json();
};

// Game 2 - get audio URL
export const getGame2AudioUrl = (taskIndex: number) =>
  request<{ audio_url: string | null; task: Task }>(`/api/game2/audio/${taskIndex}`);

// Game 2 - submit text
export const submitGame2 = (playerId: string, taskIndex: number, typedText: string) =>
  request<Game2Result>("/api/game2/submit", {
    method: "POST",
    body: JSON.stringify({ player_id: playerId, task_index: taskIndex, typed_text: typedText }),
  });

// Types
export interface PlayerProfile {
  player_id: string;
  username: string;
  level: number;
  xp: number;
  streak: number;
}

export interface Task {
  task_id: string;
  level: string;
  target_text: string;
  display_text?: string;
  meaning_vi: string;
  audio_source_path?: string;
}

export interface Game1Result {
  recognized_text: string | null;
  score: number;
  new_level: number;
  target_text: string;
  evaluated: boolean;
}

export interface Game2Result {
  score: number;
  new_level: number;
  target_text: string;
  typed_text: string;
}
