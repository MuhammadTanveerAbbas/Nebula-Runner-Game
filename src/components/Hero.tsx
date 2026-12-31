"use client";

import { useEffect, useState } from "react";
import { Shield, Clock, Zap, Crosshair, Trophy } from "lucide-react";
import { storage } from "@/lib/game/storage";
import type { GameStatus } from "@/lib/game/gameStatus";

type HeroProps = {
  gameStatus: GameStatus;
  score?: number;
};

const highlights = [
  {
    icon: Shield,
    label: "Shield",
    detail: "Blocks one hit",
    iconColor: "text-blue-400",
  },
  {
    icon: Clock,
    label: "Slow motion",
    detail: "50% speed reduction",
    iconColor: "text-purple-400",
  },
  {
    icon: Zap,
    label: "Invincible",
    detail: "Temporary immunity",
    iconColor: "text-amber-400",
  },
  {
    icon: Crosshair,
    label: "Laser sweeps",
    detail: "Starts in Hard mode",
    iconColor: "text-rose-400",
  },
];

export default function Hero({ gameStatus, score = 0 }: HeroProps) {
  const isEnded = gameStatus === "ended";
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    setHighScore(storage.getHighScore());
  }, []);

  return (
    <div className="flex flex-col items-center gap-8 text-center max-w-3xl mx-auto">
      {isEnded ? (
        <div className="flex flex-col gap-2">
          <p className="text-4xl sm:text-5xl font-medium font-headline text-white tracking-tight">
            Game over
          </p>
          <p className="text-base sm:text-lg text-neutral-400">
            Final score{" "}
            <span className="font-medium text-white tabular-nums">{score}</span>
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-neutral-400">
          <span className="px-3 py-1 rounded-full border border-white/10 bg-neutral-950">
            Free browser runner · No sign-up
          </span>
          {highScore > 0 && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 bg-neutral-950 text-white tabular-nums">
              <Trophy className="w-3.5 h-3.5 text-amber-400" strokeWidth={1.5} />
              Best {highScore.toLocaleString()}
            </span>
          )}
        </div>
      )}

      <div className="space-y-4">
        <h1 className="text-4xl sm:text-6xl font-medium font-headline tracking-tight leading-[1.06] text-white">
          Dodge asteroids, collect orbs, survive the void
        </h1>
        <p className="max-w-xl mx-auto text-base sm:text-lg text-neutral-400 leading-relaxed font-normal">
          A fast endless space runner played in your browser. Use mouse, keyboard, or touch to weave past black holes and laser sweeps across four difficulty tiers.
        </p>
      </div>

      {!isEnded && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl">
          {highlights.map(({ icon: Icon, label, detail, iconColor }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-white/10 bg-neutral-950"
            >
              <Icon className={`w-5 h-5 ${iconColor}`} strokeWidth={1.5} />
              <span className="text-sm font-medium text-white">{label}</span>
              <span className="text-xs text-neutral-500">{detail}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
