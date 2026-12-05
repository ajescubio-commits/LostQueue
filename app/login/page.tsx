
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import { apiClient } from "@/lib/api";
import { setTokens } from "@/lib/auth";
import { CONFIG } from "@/lib/config";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const { isChecking } = useAuthGuard({ requireAuth: false });

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isChecking) return null;

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await apiClient<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });

      setTokens(data.accessToken, data.refreshToken);
      router.push(CONFIG.ROUTES.DASHBOARD);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#F7F7F2] px-6">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between py-7">
        <Link href="/" className="text-xl font-bold tracking-tight text-[#24382D]">
          LostQueue<span className="text-[#63836A]">.</span>
        </Link>

        <p className="text-xs tracking-wide text-[#858B83]">
          CAMPUS LOST & FOUND
        </p>
      </header>

      <section className="flex flex-1 items-center justify-center pb-20">
        <div className="w-full max-w-[390px]">
          <div className="mb-9">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#63836A]">
              Account access
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-[#26352B]">
              Welcome back.
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#858B83]">
              Sign in to access your LostQueue account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div
                role="alert"
                className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label
                htmlFor="username"
                className="text-sm font-medium text-[#37443A]"
              >
                Username
              </Label>

              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
                className="h-12 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A]"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-[#37443A]"
              >
                Password
              </Label>

              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                className="h-12 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A]"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-md bg-[#344F3B] text-sm font-semibold text-white shadow-none transition-colors hover:bg-[#263D2D]"
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="mt-7 border-t border-[#E2E3DC] pt-6">
            <p className="text-center text-sm text-[#858B83]">
              New to LostQueue?{" "}
              <Link
                href={CONFIG.ROUTES.REGISTER}
                className="font-semibold text-[#42664B] hover:underline"
              >
                Create an account
              </Link>
            </p>
          </div>

          <p className="mt-12 text-center text-xs tracking-wide text-[#A0A49B]">
            LOSTQUEUE © 2026
          </p>
        </div>
      </section>
    </main>
  );
}
