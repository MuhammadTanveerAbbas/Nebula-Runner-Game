"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Trophy, RotateCw, Home, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { storage } from "@/lib/game/storage";

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.3 + 0.3,
      alpha: Math.random() * 0.5 + 0.2,
      speed: Math.random() * 0.25 + 0.05,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
        ctx.fill();
        s.y += s.speed;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />
  );
}

function GameOverContent() {
  const params = useSearchParams();
  const router = useRouter();
  const [highScore, setHighScore] = useState(0);

  const score = Math.max(0, parseInt(params.get("score") ?? "0", 10) || 0);
  const isNewHighScore = params.get("newHighScore") === "true";

  useEffect(() => {
    setHighScore(storage.getHighScore());
  }, []);

  const getRank = (s: number) => {
    if (s >= 600) return "Insane";
    if (s >= 300) return "Hard";
    if (s >= 100) return "Medium";
    return "Easy";
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <p className="text-sm text-neutral-500">Mission complete</p>
        <h1 className="text-4xl sm:text-6xl font-medium font-headline text-white tracking-tight">
          Game over
        </h1>
      </div>

      {isNewHighScore && (
        <div className="flex items-center gap-2 text-white bg-neutral-950 px-5 py-2 rounded-full border border-white/20">
          <Trophy className="h-4 w-4 text-amber-400" strokeWidth={1.5} />
          <span className="text-sm font-medium">New high score</span>
        </div>
      )}

      <div className="bg-neutral-950 border border-white/10 rounded-xl px-8 sm:px-10 py-8 flex flex-col items-center gap-6 w-full max-w-sm">
        <div className="flex flex-col items-center gap-1">
          <span className="text-xs text-neutral-500">Final score</span>
          <span className="text-5xl sm:text-6xl font-medium font-headline text-white tabular-nums">
            {score.toLocaleString()}
          </span>
        </div>

        <div className="w-full h-px bg-white/10" />

        <div className="grid grid-cols-3 w-full gap-2 text-sm">
          <div className="flex flex-col items-center gap-1">
            <span className="text-neutral-500 text-xs">Best</span>
            <span className="font-medium text-white tabular-nums">
              {highScore.toLocaleString()}
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-neutral-500 text-xs">Tier</span>
            <span className="font-medium text-white">{getRank(score)}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-neutral-500 text-xs">Rating</span>
            <div className="flex gap-0.5 pt-0.5">
              {[1, 2, 3].map((i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    score >= i * 100
                      ? "text-amber-400 fill-amber-400"
                      : "text-neutral-700"
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          onClick={() => router.push("/")}
          size="lg"
          variant="outline"
          className="px-6 py-5 text-sm font-medium border-white/15 bg-neutral-950 hover:bg-neutral-900 text-white"
        >
          <Home className="mr-2 h-4 w-4" strokeWidth={1.5} />
          Home
        </Button>
        <Button
          onClick={() => router.push("/game")}
          size="lg"
          className="px-7 py-5 text-sm font-medium bg-white hover:bg-neutral-200 text-black"
        >
          <RotateCw className="mr-2 h-4 w-4" strokeWidth={1.5} />
          Play again
        </Button>
      </div>

      <p className="text-xs text-neutral-500 max-w-xs">
        {score < 100
          ? "Grab orbs quickly to build your combo multiplier."
          : score < 300
            ? "Shield power-ups absorb one hit and block black hole pull."
            : "Push past 600 to reach the Insane tier."}
      </p>
    </div>
  );
}

export default function GameOverPage() {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <StarField />
      <Suspense fallback={null}>
        <GameOverContent />
      </Suspense>
    </div>
  );
}
