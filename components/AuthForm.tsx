"use client";
import { useState, useEffect, useRef } from "react";
import { loginUser, registerUser, PlayerProfile } from "@/lib/api";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface AuthFormProps {
  onSuccess: (profile: PlayerProfile) => void;
}

export function AuthForm({ onSuccess }: AuthFormProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  
  // Điền sẵn tài khoản test của bạn vào đây
  const [email, setEmail] = useState("chuong3@gmail.com"); 
  const [password, setPassword] = useState("chuong3");
  
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Sử dụng ref để đảm bảo cơ chế tự động submit chỉ chạy duy nhất 1 lần khi render
  const hasAutoSubmitted = useRef(false);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      if (mode === "login") {
        const profile = await loginUser(email, password);
        onSuccess(profile);
      } else {
        await registerUser(email, password, username);
        setSuccess("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
        setMode("login");
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Lỗi không xác định");
    } finally {
      setLoading(false);
    }
  };

  // TỰ ĐỘNG SUBMIT KHI LOAD TRANG
  useEffect(() => {
    if (mode === "login" && email && password && !hasAutoSubmitted.current) {
      hasAutoSubmitted.current = true;
      handleSubmit();
    }
  }, [mode, email, password]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center space-y-2">
          <div className="text-5xl">🇱🇦</div>
          <h1 className="text-3xl font-bold text-white">Lao Language</h1>
          <p className="text-slate-400 text-sm">Hệ thống học tiếng Lào bằng AI [Bản Test Tự Động]</p>
        </div>

        <Card glass className="p-6">
          {/* Tab switcher */}
          <div className="flex rounded-xl bg-white/5 p-1 mb-6">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(""); setSuccess(""); }}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  mode === m
                    ? "bg-indigo-600 text-white shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {m === "login" ? "Đăng nhập" : "Đăng ký"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="user@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Mật khẩu"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {mode === "register" && (
              <Input
                label="Tên hiển thị"
                placeholder="Tên của bạn"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            )}

            {error && (
              <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 space-y-1">
                <p>❌ Đăng nhập tự động thất bại.</p>
                <p className="text-xs text-red-300/80">Chi tiết: {error}</p>
              </div>
            )}
            
            {loading && (
              <p className="text-sm text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-lg px-3 py-2 animate-pulse">
                ⏳ Đang tự động đăng nhập hệ thống...
              </p>
            )}

            <Button type="submit" loading={loading} className="w-full" size="lg">
              {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}