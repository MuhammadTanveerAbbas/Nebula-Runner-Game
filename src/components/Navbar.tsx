"use client";

import { useState } from "react";
import Link from "next/link";
import { Settings as SettingsIcon, Menu, X, Play, Rocket } from "lucide-react";

interface NavbarProps {
  onHome?: () => void;
  onOpenSettings?: () => void;
}

const navLinks = [
  { label: "Features", id: "features" },
  { label: "How to play", id: "how-to-play" },
  { label: "Hazards", id: "obstacles" },
  { label: "Records", id: "leaderboard" },
];

export default function Navbar({ onHome, onOpenSettings }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={onHome}
            className="flex items-center gap-2.5 text-white hover:opacity-80 transition-opacity cursor-pointer"
            aria-label="Nebula Runner home"
          >
            <Rocket className="w-5 h-5 text-white" strokeWidth={1.75} />
            <span className="text-base font-medium font-headline tracking-tight text-white">
              Nebula Runner
            </span>
          </button>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm text-neutral-400 hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/game"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-black hover:bg-neutral-200 font-medium text-sm transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Play
            </Link>
            <button
              onClick={onOpenSettings}
              className="flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-neutral-950 hover:bg-neutral-900 text-neutral-300 hover:text-white transition-colors"
              aria-label="Settings"
            >
              <SettingsIcon className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-white/10 bg-neutral-950 hover:bg-neutral-900 text-neutral-300 hover:text-white transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm text-neutral-300 hover:text-white hover:bg-neutral-900 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <Link
            href="/game"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full mt-2 px-4 py-2.5 rounded-lg bg-white text-black font-medium text-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            Play
          </Link>
        </div>
      )}
    </nav>
  );
}
