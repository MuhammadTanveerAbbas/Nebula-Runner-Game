"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Play } from "lucide-react";
import Hero from "@/components/Hero";
import CTA from "@/components/CTA";
import Settings from "@/components/Settings";
import Navbar from "@/components/Navbar";
import Features from "@/components/Features";
import HowToPlay from "@/components/HowToPlay";
import Obstacles from "@/components/Obstacles";
import Leaderboard from "@/components/Leaderboard";
import Achievements from "@/components/Achievements";
import TechStack from "@/components/TechStack";
import Footer from "@/components/Footer";
import PrivacyBanner from "@/components/PrivacyBanner";
import { ErrorBoundary } from "@/components/ErrorBoundary";

export default function Home() {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const router = useRouter();

  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-screen bg-black text-white overflow-x-clip">
        <Navbar
          onHome={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
        <Settings
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />

        <main className="flex flex-1 flex-col items-center">
          {/* Hero */}
          <section className="w-full max-w-6xl px-4 flex flex-col items-center justify-center gap-8 text-center pt-32 pb-20 sm:pt-40 sm:pb-24">
            <Hero gameStatus="idle" />
            <CTA
              gameStatus="idle"
              onStart={() => router.push("/game")}
              onRestart={() => router.push("/game")}
              onHome={() => {}}
            />
          </section>

          <Features />
          <HowToPlay />
          <Obstacles />
          <Achievements />
          <Leaderboard />
          <TechStack />

          {/* Launch Banner */}
          <section className="w-full max-w-6xl mx-auto px-4 pb-20 pt-4">
            <div className="rounded-2xl border border-white/10 bg-neutral-950 p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-lg">
                <h2 className="text-2xl sm:text-3xl font-medium font-headline text-white tracking-tight">
                  Ready to fly?
                </h2>
                <p className="text-sm sm:text-base text-neutral-400">
                  No downloads, no accounts. Jump straight into the run on desktop or mobile.
                </p>
              </div>
              <button
                onClick={() => router.push("/game")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-neutral-200 text-black font-medium text-sm transition-colors flex-shrink-0"
              >
                <Play className="w-4 h-4 fill-current" />
                Play Nebula Runner
              </button>
            </div>
          </section>
        </main>

        <Footer />
        <PrivacyBanner />
      </div>
    </ErrorBoundary>
  );
}
