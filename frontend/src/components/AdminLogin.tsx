import { useState } from "react";
import { Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { ApiError, loginAdmin, setAuthToken } from "@/lib/api";

interface AdminLoginProps {
  onSuccess: (username: string) => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await loginAdmin(username.trim(), password);
      setAuthToken(res.access_token);
      onSuccess(res.username);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Cannot reach the backend server. Make sure FastAPI is running on port 8000.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0C0C0E]/90 p-7 sm:p-9 backdrop-blur-2xl shadow-[0_32px_80px_rgba(0,0,0,0.85)]">
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] text-white">
            <Lock className="h-5 w-5" />
          </span>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ink-dim hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Portfolio
          </Link>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
          Admin Sign In
        </h1>
        <p className="mt-1.5 text-sm text-ink-soft">
          Protected with JWT authentication. Enter your credentials to manage
          boards and upload images separately.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-xs text-red-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="block text-xs uppercase tracking-[0.14em] text-ink-dim mb-1.5"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full rounded-lg border border-canvas-border bg-[#121215] px-4 py-2.5 text-sm text-white placeholder:text-ink-dim/60 focus:border-white/50 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs uppercase tracking-[0.14em] text-ink-dim mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••"
                className="w-full rounded-lg border border-canvas-border bg-[#121215] px-4 py-2.5 pr-11 text-sm text-white placeholder:text-ink-dim/60 focus:border-white/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-dim hover:text-white transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 rounded-full bg-white py-2.5 text-sm font-semibold text-black hover:bg-ink transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-[11px] text-ink-dim text-center">
          Default local credentials are configured in{" "}
          <code className="text-ink-soft">backend/.env</code>.
        </p>
      </div>
    </div>
  );
}
