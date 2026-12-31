import { Code2, Palette, Zap, Database } from "lucide-react";

const stack = [
  {
    icon: Code2,
    iconColor: "text-blue-400",
    title: "Next.js 15 & React",
    desc: "Fast App Router architecture with strict TypeScript throughout.",
    tags: ["App Router", "TypeScript"],
  },
  {
    icon: Palette,
    iconColor: "text-purple-400",
    title: "HTML5 Canvas 2D",
    desc: "Direct 2D rendering for smooth parallax stars, physics, and particle effects.",
    tags: ["60 fps", "Responsive"],
  },
  {
    icon: Zap,
    iconColor: "text-emerald-400",
    title: "Web Audio API",
    desc: "Procedural sound effects synthesized in real time without audio files.",
    tags: ["Zero downloads", "Low latency"],
  },
  {
    icon: Database,
    iconColor: "text-amber-400",
    title: "Local storage",
    desc: "Private client-side persistence for scores, achievements, and preferences.",
    tags: ["Private", "Offline ready"],
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="w-full max-w-6xl mx-auto px-4 py-16 sm:py-20 border-t border-white/10">
      <div className="max-w-xl mb-10 space-y-2">
        <p className="text-sm text-neutral-500">Architecture</p>
        <h2 className="text-2xl sm:text-3xl font-medium font-headline text-white tracking-tight">
          Built to run anywhere
        </h2>
        <p className="text-sm sm:text-base text-neutral-400">
          No backend, no accounts, no tracking. Just the game in your browser.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stack.map(({ icon: Icon, iconColor, title, desc, tags }) => (
          <div
            key={title}
            className="bg-neutral-950 p-6 rounded-xl border border-white/10"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center mb-4">
              <Icon className={`h-5 w-5 ${iconColor}`} strokeWidth={1.5} />
            </div>
            <h3 className="text-base font-medium text-white mb-1.5">{title}</h3>
            <p className="text-sm text-neutral-400 leading-relaxed mb-4">{desc}</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-neutral-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
