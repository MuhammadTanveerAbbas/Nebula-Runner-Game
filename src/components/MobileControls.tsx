"use client";

import { useCallback, useRef, useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import type { MoveDirection } from "@/lib/game/types";

interface MobileControlsProps {
  onMove: (direction: MoveDirection) => void;
  isGameActive: boolean;
}

const btnBase =
  "w-12 h-12 rounded-xl flex items-center justify-center select-none touch-manipulation transition-colors duration-75 border focus:outline-none focus-visible:ring-1 focus-visible:ring-white/50";
const btnIdle = "bg-neutral-950 border-white/15 text-white";
const btnActive = "bg-white text-black border-white";

interface DirButtonProps {
  dir: MoveDirection;
  pressed: Set<string>;
  onStart: (dir: MoveDirection) => void;
  onStop: (dir: MoveDirection) => void;
  children: React.ReactNode;
}

function DirButton({
  dir,
  pressed,
  onStart,
  onStop,
  children,
}: DirButtonProps) {
  return (
    <button
      type="button"
      className={cn(btnBase, pressed.has(dir) ? btnActive : btnIdle)}
      onTouchStart={(e) => {
        e.preventDefault();
        onStart(dir);
      }}
      onTouchEnd={(e) => {
        e.preventDefault();
        onStop(dir);
      }}
      onTouchCancel={(e) => {
        e.preventDefault();
        onStop(dir);
      }}
      aria-label={`Move ${dir}`}
    >
      {children}
    </button>
  );
}

export default function MobileControls({
  onMove,
  isGameActive,
}: MobileControlsProps) {
  const isMobile = useIsMobile();
  const intervalsRef = useRef<Map<string, ReturnType<typeof setInterval>>>(
    new Map(),
  );
  const [pressed, setPressed] = useState<Set<string>>(new Set());

  const stopAll = useCallback(() => {
    intervalsRef.current.forEach((id) => clearInterval(id));
    intervalsRef.current.clear();
    setPressed(new Set());
  }, []);

  const startMove = useCallback(
    (dir: MoveDirection) => {
      if (!isGameActive || intervalsRef.current.has(dir)) return;
      setPressed((p) => new Set(p).add(dir));
      onMove(dir);
      const id = setInterval(() => {
        if (isGameActive) onMove(dir);
      }, 16);
      intervalsRef.current.set(dir, id);
    },
    [isGameActive, onMove],
  );

  const stopMove = useCallback((dir: MoveDirection) => {
    const id = intervalsRef.current.get(dir);
    if (id !== undefined) {
      clearInterval(id);
      intervalsRef.current.delete(dir);
    }
    setPressed((p) => {
      const n = new Set(p);
      n.delete(dir);
      return n;
    });
  }, []);

  useEffect(() => {
    if (!isGameActive) {
      intervalsRef.current.forEach((id) => clearInterval(id));
      intervalsRef.current.clear();
    }
  }, [isGameActive]);

  useEffect(() => () => stopAll(), [stopAll]);

  if (!isMobile) return null;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 transition-opacity",
        !isGameActive && "opacity-40 pointer-events-none",
      )}
    >
      <div className="grid grid-cols-3 grid-rows-3 gap-1.5">
        <div />
        <DirButton
          dir="up"
          pressed={pressed}
          onStart={startMove}
          onStop={stopMove}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 3l7 7H13v7H7v-7H3l7-7z" />
          </svg>
        </DirButton>
        <div />
        <DirButton
          dir="left"
          pressed={pressed}
          onStart={startMove}
          onStop={stopMove}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M3 10l7-7v4h7v6h-7v4L3 10z" />
          </svg>
        </DirButton>
        <div className="w-12 h-12 rounded-xl bg-neutral-950/60 border border-white/10" />
        <DirButton
          dir="right"
          pressed={pressed}
          onStart={startMove}
          onStop={stopMove}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17 10l-7 7v-4H3V9h7V5l7 5z" />
          </svg>
        </DirButton>
        <div />
        <DirButton
          dir="down"
          pressed={pressed}
          onStart={startMove}
          onStop={stopMove}
        >
          <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 17l-7-7h4V3h6v7h4l-7 7z" />
          </svg>
        </DirButton>
        <div />
      </div>
      <span className="text-[11px] text-neutral-500">
        Drag on screen or use D-pad
      </span>
    </div>
  );
}
