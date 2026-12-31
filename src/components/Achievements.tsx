"use client";

import { useEffect, useState } from "react";
import { storage } from "@/lib/game/storage";
import { Award, Star, Flame, Crown, Lock } from "lucide-react";

export default function Achievements() {
  const [achievements, setAchievements] = useState<string[]>([]);
  const [totalGames, setTotalGames] = useState(0);

  useEffect(() => {
    const data = storage.getData();
    setAchievements(data.achievements);
    setTotalGames(data.totalGames);
  }, []);

  const allAchievements = [
    {
      id: "First Blood",
      name: "First launch",
      desc: "Complete your first run",
      icon: Award,
      iconColor: "text-blue-400",
      unlocked: totalGames > 0 || achievements.length > 0,
    },
    {
      id: "Survivor",
      name: "Survivor",
      desc: "Reach 100 points in a run",
      icon: Star,
      iconColor: "text-amber-400",
      unlocked: achievements.includes("Survivor"),
    },
    {
      id: "Combo Master",
      name: "Combo master",
      desc: "Hold a high-velocity combo streak",
      icon: Flame,
      iconColor: "text-orange-400",
      unlocked: achievements.includes("Combo Master"),
    },
    {
      id: "Legend",
      name: "Legend",
      desc: "Reach 500 points in a run",
      icon: Crown,
      iconColor: "text-emerald-400",
      unlocked: achievements.includes("Legend"),
    },
  ];

  const unlockedCount = allAchievements.filter((a) => a.unlocked).length;

  return (
    <section id="achievements" className="w-full max-w-6xl mx-auto px-4 py-16 sm:py-20 border-t border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="max-w-xl space-y-2">
          <p className="text-sm text-neutral-500">Achievements</p>
          <h2 className="text-2xl sm:text-3xl font-medium font-headline text-white tracking-tight">
            Pilot badges
          </h2>
          <p className="text-sm sm:text-base text-neutral-400">
            Stored locally in your browser with no account required.
          </p>
        </div>
        <p className="text-sm text-neutral-400 tabular-nums">
          {unlockedCount} of {allAchievements.length} unlocked
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {allAchievements.map((achievement) => {
          const Icon = achievement.icon;
          return (
            <div
              key={achievement.id}
              className={`p-6 rounded-xl border transition-colors ${
                achievement.unlocked
                  ? "bg-neutral-900 border-white/25"
                  : "bg-neutral-950 border-white/10"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center">
                  <Icon
                    className={`h-5 w-5 ${achievement.unlocked ? achievement.iconColor : "text-neutral-600"}`}
                    strokeWidth={1.5}
                  />
                </div>
                {achievement.unlocked ? (
                  <span className="text-xs font-medium text-white">Unlocked</span>
                ) : (
                  <Lock className="w-4 h-4 text-neutral-600" strokeWidth={1.5} />
                )}
              </div>
              <h3 className="text-base font-medium text-white mb-1">
                {achievement.name}
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {achievement.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
