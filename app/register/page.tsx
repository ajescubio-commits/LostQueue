
"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import { apiClient } from "@/lib/api";
import { CONFIG } from "@/lib/config";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function RegisterPage() {
  const router = useRouter();
  const { isChecking } = useAuthGuard({ requireAuth: false });

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    first_name: "",
    last_name: "",
    course: "",
    year_level: "",
    phone: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isChecking) return null;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await apiClient("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          first_name: formData.first_name,
          last_name: formData.last_name,
          course: formData.course,
          year_level: Number(formData.year_level),
          phone: formData.phone,
        }),
      });

      router.push(CONFIG.ROUTES.LOGIN);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "";

      if (
        message.toLowerCase().includes("already exists") ||
        message.toLowerCase().includes("duplicate") ||
        message.includes("409")
      ) {
        setError(
          "Account already exists. Please use another username."
        );
      } else {
        setError(
          message || "Registration failed. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F7F7F2] px-6">

      {/* Header */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between py-7">

        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-[#26352B]"
        >
          LostQueue<span className="text-[#63836A]">.</span>
        </Link>

        <p className="text-xs tracking-wide text-[#858B83]">
          CAMPUS LOST & FOUND
        </p>

      </header>

      {/* Registration Section */}
      <section className="flex justify-center pb-16 pt-8">

        <div className="w-full max-w-[480px]">

          {/* Heading */}
          <div className="mb-8">

            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#63836A]">
              Create an account
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-[#26352B]">
              Join LostQueue.
            </h1>

            <p className="mt-2 text-sm leading-6 text-[#858B83]">
              Register your account to access the campus lost and found system.
            </p>

          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-5">

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </div>
            )}

            {/* First Name and Last Name */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="space-y-2">
                <Label
                  htmlFor="first_name"
                  className="text-sm font-medium text-[#37443A]"
                >
                  First Name
                </Label>

                <Input
                  id="first_name"
                  name="first_name"
                  placeholder="First name"
                  value={formData.first_name}
                  onChange={handleChange}
                  required
                  className="h-11 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A]"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="last_name"
                  className="text-sm font-medium text-[#37443A]"
                >
                  Last Name
                </Label>

                <Input
                  id="last_name"
                  name="last_name"
                  placeholder="Last name"
                  value={formData.last_name}
                  onChange={handleChange}
                  required
                  className="h-11 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A]"
                />
              </div>

            </div>

            {/* Username */}
            <div className="space-y-2">

              <Label
                htmlFor="username"
                className="text-sm font-medium text-[#37443A]"
              >
                Username
              </Label>

              <Input
                id="username"
                name="username"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
                autoComplete="username"
                required
                className="h-11 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A]"
              />

            </div>

            {/* Course and Year Level */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="space-y-2">
                <Label
                  htmlFor="course"
                  className="text-sm font-medium text-[#37443A]"
                >
                  Course
                </Label>

                <Input
                  id="course"
                  name="course"
                  placeholder="Enter course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className="h-11 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A]"
                />
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="year_level"
                  className="text-sm font-medium text-[#37443A]"
                >
                  Year Level
                </Label>

                <Input
                  id="year_level"
                  name="year_level"
                  type="number"
                  min="1"
                  max="4"
                  placeholder="1 - 4"
                  value={formData.year_level}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (value === "" || /^[1-4]$/.test(value)) {
                      handleChange(e);
                    }
                  }}
                  required
                  className="h-11 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A] [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
              </div>

            </div>

            {/* Phone */}
            <div className="space-y-2">

              <Label
                htmlFor="phone"
                className="text-sm font-medium text-[#37443A]"
              >
                Phone Number
              </Label>

              <Input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="h-11 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A]"
              />

            </div>

            {/* Password */}
            <div className="space-y-2">

              <Label
                htmlFor="password"
                className="text-sm font-medium text-[#37443A]"
              >
                Password
              </Label>

              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                required
                className="h-11 rounded-md border-[#DDE0D8] bg-white px-4 text-sm text-[#26352B] shadow-none placeholder:text-[#A4A99F] focus-visible:ring-1 focus-visible:ring-[#63836A]"
              />

            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={loading}
              className="h-12 w-full rounded-md bg-[#344F3B] text-sm font-semibold text-white shadow-none transition-colors hover:bg-[#263D2D]"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </Button>

          </form>

          {/* Login Link */}
          <div className="mt-7 border-t border-[#E2E3DC] pt-6">

            <p className="text-center text-sm text-[#858B83]">
              Already have an account?{" "}
              <Link
                href={CONFIG.ROUTES.LOGIN}
                className="font-semibold text-[#42664B] hover:underline"
              >
                Sign in
              </Link>
            </p>

          </div>

          {/* Footer */}
          <p className="mt-10 text-center text-xs tracking-wide text-[#A0A49B]">
            LOSTQUEUE © 2026
          </p>

        </div>

      </section>
    </main>
  );
}
