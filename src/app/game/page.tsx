"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import GameCanvas from "@/components/GameCanvas";
import MobileControls from "@/components/MobileControls";
import Settings from "@/components/Settings";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { cn } from "@/lib/utils";
import { Pause, Play, HomeIcon, Settings as SettingsIcon } from "lucide-react";
import type { MoveDirection } from "@/lib/game/types";

export default function GamePage() {
  const router = useRouter();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleCollision = useCallback(() => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 300);
  }, []);

  const handleEndGame = useCallback(
    (finalScore: number, isNewHighScore: boolean) => {
      router.push(
        `/game-over?score=${finalScore}&newHighScore=${isNewHighScore}`,
      );
    },
    [router],
  );

  const handleHome = useCallback(() => {
    router.push("/");
  }, [router]);

  const handleMobileMove = useCallback((direction: MoveDirection) => {
    window.dispatchEvent(
      new CustomEvent("nebula-move", { detail: { direction } }),
    );
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isSettingsOpen) {
        if (e.key === "Escape") setIsSettingsOpen(false);
        return;
      }
      if (e.key === "Escape" || e.key === "p" || e.key === "P") {
        e.preventDefault();
        setIsPaused((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isSettingsOpen]);

  return (
    <ErrorBoundary>
      <div className="flex flex-col min-h-[100dvh] bg-black text-white overflow-x-clip">
        <Settings
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
        />

        {/* Mobile top bar (in flow so it never clips or overlaps the canvas) */}
        <header className="sm:hidden w-full flex items-center justify-between px-3 pt-3 pb-2 flex-shrink-0">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPaused((p) => !p)}
              className="h-9 px-3 rounded-lg bg-neutral-950 flex items-center gap-1.5 text-white border border-white/15 text-xs font-medium"
              aria-label={isPaused ? "Resume" : "Pause"}
            >
              {isPaused ? (
                <Play size={14} className="text-emerald-400" strokeWidth={1.5} />
              ) : (
                <Pause size={14} className="text-amber-400" strokeWidth={1.5} />
              )}
              <span>{isPaused ? "Resume" : "Pause"}</span>
            </button>
            <button
              onClick={handleHome}
              className="w-9 h-9 rounded-lg bg-neutral-950 flex items-center justify-center text-white border border-white/15"
              aria-label="Home"
            >
              <HomeIcon size={15} className="text-blue-400" strokeWidth={1.5} />
            </button>
          </div>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="w-9 h-9 rounded-lg bg-neutral-950 flex items-center justify-center text-white border border-white/15"
            aria-label="Settings"
          >
            <SettingsIcon size={15} className="text-neutral-300" strokeWidth={1.5} />
          </button>
        </header>

        <main
          className={cn(
            "flex flex-1 flex-col items-center justify-between sm:justify-center p-3 pt-1 sm:p-4 sm:pt-6 gap-3 sm:gap-4",
            isShaking && "animate-shake",
          )}
        >
          <div className="w-full flex flex-col items-center justify-center gap-4 text-center flex-1 sm:flex-initial">
            <div className="w-full flex justify-center">
              <GameCanvas
                onEndGame={handleEndGame}
                onCollision={handleCollision}
                paused={isPaused}
                onPauseToggle={() => setIsPaused((p) => !p)}
              />
            </div>

            {/* Desktop action bar */}
            <div className="hidden sm:flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-neutral-950">
              <button
                onClick={() => setIsPaused((p) => !p)}
                className="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white border border-white/10 transition-colors text-xs font-medium flex items-center gap-2"
                aria-label={isPaused ? "Resume" : "Pause"}
              >
                {isPaused ? (
                  <Play size={14} className="text-emerald-400" strokeWidth={1.5} />
                ) : (
                  <Pause size={14} className="text-amber-400" strokeWidth={1.5} />
                )}
                <span>{isPaused ? "Resume" : "Pause"}</span>
              </button>
              <button
                onClick={handleHome}
                className="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white border border-white/10 transition-colors text-xs font-medium flex items-center gap-2"
                aria-label="Home"
              >
                <HomeIcon size={14} className="text-blue-400" strokeWidth={1.5} />
                <span>Home</span>
              </button>
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white border border-white/10 transition-colors text-xs font-medium flex items-center gap-2"
                aria-label="Settings"
              >
                <SettingsIcon size={14} className="text-neutral-300" strokeWidth={1.5} />
                <span>Settings</span>
              </button>
              <div className="hidden md:flex items-center gap-2 pl-3 pr-2 ml-1 border-l border-white/10 text-xs text-neutral-500">
                <span>Move</span>
                <kbd className="px-1.5 py-0.5 rounded bg-neutral-900 border border-white/10 text-[11px] text-neutral-300">
                  Mouse
                </kbd>
                <kbd className="px-1.5 py-0.5 rounded bg-neutral-900 border border-white/10 text-[11px] text-neutral-300">
                  WASD
                </kbd>
                <span className="text-neutral-700">·</span>
                <span>Pause</span>
                <kbd className="px-1.5 py-0.5 rounded bg-neutral-900 border border-white/10 text-[11px] text-neutral-300">
                  P
                </kbd>
              </div>
            </div>
          </div>

          {/* Mobile D-pad docked cleanly below the canvas — never overlaps gameplay */}
          <div className="sm:hidden w-full flex justify-center pb-3 flex-shrink-0">
            <MobileControls onMove={handleMobileMove} isGameActive={!isPaused} />
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
}
