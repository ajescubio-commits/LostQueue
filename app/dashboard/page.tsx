
"use client";

import { useRouter } from "next/navigation";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import { clearTokens } from "@/lib/auth";
import { CONFIG } from "@/lib/config";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  LogOut,
  ArrowUpRight,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { isChecking } = useAuthGuard();

  if (isChecking) return null;

  const handleLogout = () => {
    clearTokens();
    router.replace(CONFIG.ROUTES.LOGIN);
  };

  return (
    <main className="min-h-screen bg-[#F7F7F2]">
      <header className="border-b border-[#E2E3DC] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#344F3B] text-white">
              <span className="text-sm font-bold tracking-tight">
                LQ
              </span>
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-[#26352B]">
                LostQueue
              </h1>
              <p className="text-xs text-[#858B83]">
                Campus Lost & Found
              </p>
            </div>
          </div>

          <Button
            onClick={handleLogout}
            variant="outline"
            className="h-10 rounded-md border-[#DDE0D8] text-[#455349] shadow-none hover:bg-[#F2F4EF]"
          >
            <LogOut size={16} className="mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <section className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-sm text-[#858B83]">
            <span className="font-semibold text-[#63836A]">LQ</span>
            <span>/</span>
            <span>Dashboard</span>
          </div>

          <h2 className="text-3xl font-semibold tracking-tight text-[#26352B]">
            Overview
          </h2>

          <p className="mt-2 text-sm text-[#858B83]">
            Manage and keep track of lost and found belongings.
          </p>
        </section>

        <section className="mb-10 flex flex-col justify-between gap-5 border border-[#DDE3D8] bg-[#EDF1E9] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#63836A]">
              Welcome to LostQueue
            </p>

            <h3 className="text-2xl font-semibold text-[#26352B]">
              Everything in one place.
            </h3>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#737F73]">
              Report lost items, submit found belongings,
              and monitor your claims through one organized system.
            </p>
          </div>

          <div className="hidden h-20 w-20 items-center justify-center border border-[#D5DED1] bg-white text-[#42664B] sm:flex">
            <svg viewBox="0 0 64 64" className="h-12 w-12" fill="none">
              <rect
                x="9"
                y="13"
                width="46"
                height="38"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M9 23H55"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle cx="16" cy="18" r="1.5" fill="#D9954D" />
              <circle cx="22" cy="18" r="1.5" fill="#D9954D" />
              <path
                d="M19 33H45M19 40H37"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-[#26352B]">
              Summary
            </h3>
            <p className="mt-1 text-sm text-[#858B83]">
              Overview of your lost and found activities.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Card className="gap-3 rounded-md border-[#E2E3DC] bg-white py-5 shadow-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardDescription className="text-sm font-medium text-[#858B83]">
                  Lost Items
                </CardDescription>

                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#EDF1E9]">
                  <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                    <rect
                      x="7"
                      y="5"
                      width="26"
                      height="30"
                      rx="3"
                      stroke="#42664B"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M13 14H27M13 20H27M13 26H21"
                      stroke="#42664B"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                    <circle cx="29" cy="29" r="5" fill="#D9954D" />
                  </svg>
                </div>
              </CardHeader>

              <CardContent>
                <CardTitle className="text-3xl font-semibold text-[#26352B]">
                  —
                </CardTitle>
                <p className="mt-2 text-xs text-[#969C93]">
                  Reported lost belongings
                </p>
              </CardContent>
            </Card>

            <Card className="gap-3 rounded-md border-[#E2E3DC] bg-white py-5 shadow-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardDescription className="text-sm font-medium text-[#858B83]">
                  Found Items
                </CardDescription>

                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#EDF1E9]">
                  <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                    <path
                      d="M5 15L20 6L35 15V33H5V15Z"
                      stroke="#42664B"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5 15H35M13 15V33M27 15V33"
                      stroke="#42664B"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M16 24L19 27L25 20"
                      stroke="#D9954D"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </CardHeader>

              <CardContent>
                <CardTitle className="text-3xl font-semibold text-[#26352B]">
                  —
                </CardTitle>
                <p className="mt-2 text-xs text-[#969C93]">
                  Reported found belongings
                </p>
              </CardContent>
            </Card>

            <Card className="gap-3 rounded-md border-[#E2E3DC] bg-white py-5 shadow-none sm:col-span-2 lg:col-span-1">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardDescription className="text-sm font-medium text-[#858B83]">
                  My Claims
                </CardDescription>

                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#EDF1E9]">
                  <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                    <path
                      d="M10 5H25L31 11V35H10V5Z"
                      stroke="#42664B"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M25 5V12H31M15 18H26M15 23H26"
                      stroke="#42664B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15 29L18 32L25 25"
                      stroke="#D9954D"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </CardHeader>

              <CardContent>
                <CardTitle className="text-3xl font-semibold text-[#26352B]">
                  —
                </CardTitle>
                <p className="mt-2 text-xs text-[#969C93]">
                  Your submitted claims
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <div className="mb-5">
            <h3 className="text-lg font-semibold text-[#26352B]">
              Quick Actions
            </h3>
            <p className="mt-1 text-sm text-[#858B83]">
              Choose an action to get started.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <Card className="gap-4 rounded-md border-[#E2E3DC] bg-white py-6 shadow-none transition-colors hover:border-[#AABBA8]">
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center bg-[#EDF1E9]">
                  <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                    <rect
                      x="7"
                      y="5"
                      width="26"
                      height="30"
                      rx="3"
                      stroke="#42664B"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M13 14H27M13 20H27M13 26H21"
                      stroke="#42664B"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                    <circle cx="29" cy="29" r="5" fill="#D9954D" />
                  </svg>
                </div>

                <CardTitle className="text-base font-semibold text-[#26352B]">
                  Report Lost Item
                </CardTitle>

                <CardDescription className="leading-6 text-[#858B83]">
                  Create a report for an item you have lost.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Button
                  disabled
                  className="h-10 w-full rounded-md bg-[#344F3B] text-white shadow-none"
                >
                  Coming Soon
                  <ArrowUpRight size={16} className="ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="gap-4 rounded-md border-[#E2E3DC] bg-white py-6 shadow-none transition-colors hover:border-[#AABBA8]">
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center bg-[#EDF1E9]">
                  <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                    <path
                      d="M5 15L20 6L35 15V33H5V15Z"
                      stroke="#42664B"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5 15H35M13 15V33M27 15V33"
                      stroke="#42664B"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M16 24L19 27L25 20"
                      stroke="#D9954D"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <CardTitle className="text-base font-semibold text-[#26352B]">
                  Report Found Item
                </CardTitle>

                <CardDescription className="leading-6 text-[#858B83]">
                  Submit information about an item you found.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Button
                  disabled
                  className="h-10 w-full rounded-md bg-[#344F3B] text-white shadow-none"
                >
                  Coming Soon
                  <ArrowUpRight size={16} className="ml-2" />
                </Button>
              </CardContent>
            </Card>

            <Card className="gap-4 rounded-md border-[#E2E3DC] bg-white py-6 shadow-none transition-colors hover:border-[#AABBA8]">
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center bg-[#EDF1E9]">
                  <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
                    <path
                      d="M10 5H25L31 11V35H10V5Z"
                      stroke="#42664B"
                      strokeWidth="1.7"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M25 5V12H31M15 18H26M15 23H26"
                      stroke="#42664B"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15 29L18 32L25 25"
                      stroke="#D9954D"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <CardTitle className="text-base font-semibold text-[#26352B]">
                  View My Claims
                </CardTitle>

                <CardDescription className="leading-6 text-[#858B83]">
                  Check the status of your submitted claims.
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Button
                  disabled
                  className="h-10 w-full rounded-md bg-[#344F3B] text-white shadow-none"
                >
                  Coming Soon
                  <ArrowUpRight size={16} className="ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <footer className="mt-14 border-t border-[#E2E3DC] pt-6">
          <p className="text-center text-xs text-[#969C93]">
            © 2026 LostQueue. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
