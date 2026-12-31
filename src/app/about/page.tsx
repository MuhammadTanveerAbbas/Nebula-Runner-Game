import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Play, Github, Linkedin, Twitter, Globe } from "lucide-react";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Nebula Runner: a free browser-based endless space runner built with Next.js, React and the Canvas API. No sign-up, no backend, your scores stay in your browser. Built by Muhammad Tanveer Abbas.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
  },
};

const faqs = [
  {
    q: "What is Nebula Runner?",
    a: "Nebula Runner is an endless space runner you play in the browser. You steer a ship through asteroid fields, collect orbs and power-ups, and try to beat your high score. Each run gets harder as your score climbs through four difficulty tiers: Easy, Medium, Hard, and Insane.",
  },
  {
    q: "Is it free?",
    a: "Yes. The game is free with no sign-up, no ads and no purchases.",
  },
  {
    q: "What do I need to play?",
    a: "Any modern browser on desktop or phone. On desktop you steer with the mouse, WASD, or arrow keys; on touch screens with your finger or the on-screen D-pad. Space, P, or Escape pauses the game.",
  },
  {
    q: "Where is my data stored?",
    a: "Only in your own browser, using localStorage. High scores, statistics, achievements and settings never leave your device. There is no account and no server database.",
  },
  {
    q: "Does it work offline?",
    a: "After the page has loaded it needs no network to keep playing, because all game logic runs in your browser. Loading the page itself the first time needs a connection.",
  },
  {
    q: "Can I use it on my phone?",
    a: "Yes. The layout adapts to small screens and a D-pad appears on touch devices during play.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-foreground">
      <header className="w-full border-b border-border/50">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Nebula Runner
          </Link>
          <Link
            href="/game"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-black text-sm font-bold hover:bg-white/90 transition-colors"
          >
            <Play className="h-4 w-4" />
            Play
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-14 flex flex-col gap-12">
        <section className="flex flex-col gap-4">
          <h1 className="text-3xl sm:text-4xl font-medium font-headline tracking-tight text-white">
            About Nebula Runner
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Nebula Runner is a free endless space runner for the browser. Dodge
            asteroids, collect orbs, grab power-ups and survive as long as you
            can while the difficulty climbs from EASY to INSANE. It is built for
            quick runs on desktop or phone, with no account and nothing to
            install.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            The game is made by Muhammad Tanveer Abbas with Next.js, React,
            TypeScript, Tailwind CSS and the HTML5 Canvas API. Sound is
            synthesized live with the Web Audio API, and every score is saved in
            your browser&apos;s localStorage.
          </p>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="text-2xl font-medium font-headline text-white tracking-tight">Questions people ask</h2>
          {faqs.map(({ q, a }) => (
            <div key={q} className="flex flex-col gap-2">
              <h3 className="font-medium text-white">{q}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {a}
              </p>
            </div>
          ))}
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-2xl font-medium font-headline text-white tracking-tight">Contact</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Found a bug or have an idea? Open an issue on GitHub. For
            everything else, reach out on LinkedIn or X.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/MuhammadTanveerAbbas/Nebula-Runner-Game/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub issues
            </a>
            <a
              href="https://linkedin.com/in/muhammadtanveerabbas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="https://x.com/m_tanveerabbas"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
            >
              <Twitter className="h-4 w-4" />
              X
            </a>
            <a
              href="https://muhammadtanveerabbas.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors"
            >
              <Globe className="h-4 w-4" />
              Portfolio
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
