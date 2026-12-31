"use client";

import { useEffect, useState } from "react";
import { storage } from "@/lib/game/storage";
import { Trophy, Target, TrendingUp } from "lucide-react";

export default function Leaderboard() {
  const [stats, setStats] = useState({ highScore: 0, totalGames: 0, totalScore: 0 });

  useEffect(() => {
    const data = storage.getData();
    setStats({
      highScore: data.highScore,
      totalGames: data.totalGames,
      totalScore: data.totalScore,
    });
  }, []);

  const avgScore =
    stats.totalGames > 0 ? Math.round(stats.totalScore / stats.totalGames) : 0;

  const cards = [
    {
      icon: Trophy,
      iconColor: "text-amber-400",
      label: "High score",
      value: stats.highScore.toLocaleString(),
    },
    {
      icon: Target,
      iconColor: "text-blue-400",
      label: "Total runs",
      value: stats.totalGames.toLocaleString(),
    },
    {
      icon: TrendingUp,
      iconColor: "text-emerald-400",
      label: "Average score",
      value: avgScore.toLocaleString(),
    },
  ];

  return (
    <section id="leaderboard" className="w-full max-w-6xl mx-auto px-4 py-16 sm:py-20 border-t border-white/10">
      <div className="max-w-xl mb-10 space-y-2">
        <p className="text-sm text-neutral-500">Statistics</p>
        <h2 className="text-2xl sm:text-3xl font-medium font-headline text-white tracking-tight">
          Personal records
        </h2>
        <p className="text-sm sm:text-base text-neutral-400">
          {stats.totalGames === 0
            ? "Finish your first run to start recording scores."
            : "Your stats tracked locally in this browser."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map(({ icon: Icon, iconColor, label, value }) => (
          <div
            key={label}
            className="bg-neutral-950 p-6 rounded-xl border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-sm text-neutral-400">{label}</span>
              <Icon className={`h-5 w-5 ${iconColor}`} strokeWidth={1.5} />
            </div>
            <div className="text-4xl font-medium font-headline text-white tabular-nums">
              {value}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
