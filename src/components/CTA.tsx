"use client";

import { Button } from "@/components/ui/button";
import { Play, RotateCw, Home } from "lucide-react";
import type { GameStatus } from "@/lib/game/gameStatus";

type CTAProps = {
  gameStatus: GameStatus;
  onStart: () => void;
  onRestart: () => void;
  onHome: () => void;
};

export default function CTA({
  gameStatus,
  onStart,
  onRestart,
  onHome,
}: CTAProps) {
  if (gameStatus === "playing") {
    return null;
  }

  if (gameStatus === "ended") {
    return (
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={onHome}
          size="lg"
          variant="outline"
          className="px-6 py-5 text-sm font-medium border-white/15 bg-neutral-950 hover:bg-neutral-900 text-white"
        >
          <Home className="mr-2 h-4 w-4" strokeWidth={1.5} />
          Back to home
        </Button>
        <Button
          onClick={onRestart}
          size="lg"
          className="px-7 py-5 text-sm font-medium bg-white hover:bg-neutral-200 text-black"
        >
          <RotateCw className="mr-2 h-4 w-4" strokeWidth={1.5} />
          Play again
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3">
      <Button
        onClick={onStart}
        size="lg"
        className="px-8 py-6 text-sm font-medium bg-white hover:bg-neutral-200 text-black rounded-lg"
      >
        <Play className="mr-2 h-4 w-4 fill-current" />
        Launch game
      </Button>
      <a
        href="#how-to-play"
        className="px-6 py-3 rounded-lg text-sm font-medium text-neutral-300 hover:text-white border border-white/15 bg-neutral-950 hover:bg-neutral-900 transition-colors"
      >
        How to play
      </a>
    </div>
  );
}
