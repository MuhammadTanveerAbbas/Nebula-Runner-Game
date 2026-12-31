import Link from "next/link";
import { Github, Globe, Rocket } from "lucide-react";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-white">
              <Rocket className="w-5 h-5 text-white" strokeWidth={1.75} />
              <span className="text-base font-medium font-headline tracking-tight">
                Nebula Runner
              </span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              A free browser space runner. Dodge asteroids, collect orbs, and survive the void with zero sign-up or tracking.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="flex flex-col gap-2.5">
              <h3 className="text-sm font-medium text-white">Game</h3>
              <Link href="/game" className="text-sm text-neutral-400 hover:text-white transition-colors">
                Play now
              </Link>
              <a href="#features" className="text-sm text-neutral-400 hover:text-white transition-colors">
                Features
              </a>
              <a href="#how-to-play" className="text-sm text-neutral-400 hover:text-white transition-colors">
                How to play
              </a>
              <Link href="/about" className="text-sm text-neutral-400 hover:text-white transition-colors">
                About
              </Link>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-sm font-medium text-white">Project</h3>
              <a
                href="https://github.com/MuhammadTanveerAbbas/Nebula-Runner-Game"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-400 hover:text-white transition-colors flex items-center gap-2"
              >
                <Github className="w-4 h-4 text-neutral-300" strokeWidth={1.5} />
                GitHub
              </a>
              <a
                href="https://nebula-space-runner.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-400 hover:text-white transition-colors"
              >
                Live demo
              </a>
              <a
                href="https://github.com/MuhammadTanveerAbbas/Nebula-Runner-Game/blob/main/LICENSE"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-400 hover:text-white transition-colors"
              >
                MIT License
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-white">Creator</h3>
              <div className="flex flex-col gap-2">
                <a
                  href="https://linkedin.com/in/muhammadtanveerabbas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-sm text-neutral-400 hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 rounded-md bg-neutral-900 border border-white/10 group-hover:border-white/25 flex items-center justify-center text-[#0A66C2] transition-colors">
                    <LinkedInIcon />
                  </span>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://x.com/m_tanveerabbas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-sm text-neutral-400 hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 rounded-md bg-neutral-900 border border-white/10 group-hover:border-white/25 flex items-center justify-center text-white transition-colors">
                    <XIcon />
                  </span>
                  <span>X</span>
                </a>
                <a
                  href="https://muhammadtanveerabbas.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-sm text-neutral-400 hover:text-white transition-colors"
                >
                  <span className="w-7 h-7 rounded-md bg-neutral-900 border border-white/10 group-hover:border-white/25 flex items-center justify-center text-blue-400 transition-colors">
                    <Globe className="w-3.5 h-3.5" strokeWidth={1.75} />
                  </span>
                  <span>Portfolio</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} Nebula Runner · MIT License</p>
          <p>
            Built by{" "}
            <a
              href="https://muhammadtanveerabbas.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-white transition-colors"
            >
              Tanveer
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
