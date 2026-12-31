import { Hexagon, Circle, Minus } from "lucide-react";

const hazards = [
  {
    icon: Hexagon,
    iconColor: "text-orange-400",
    title: "Asteroids",
    tag: "High damage",
    tier: "All tiers",
    desc: "Jagged rotating rocks that accelerate over time. Near-misses can split them into smaller fragments.",
  },
  {
    icon: Circle,
    iconColor: "text-violet-400",
    title: "Black holes",
    tag: "Gravity pull",
    tier: "Medium+",
    desc: "Gravitational vortexes that pull your ship inward. Shield and Invincibility cancel the pull.",
  },
  {
    icon: Minus,
    iconColor: "text-rose-400",
    title: "Laser beams",
    tag: "Sweep hazard",
    tier: "Hard+",
    desc: "Horizontal beams that blink a 1.5-second warning telegraph before firing across the screen.",
  },
];

export default function Obstacles() {
  return (
    <section id="obstacles" className="w-full max-w-6xl mx-auto px-4 py-16 sm:py-20 border-t border-white/10">
      <div className="max-w-xl mb-10 space-y-2">
        <p className="text-sm text-neutral-500">Hazards</p>
        <h2 className="text-2xl sm:text-3xl font-medium font-headline text-white tracking-tight">
          Obstacles in the void
        </h2>
        <p className="text-sm sm:text-base text-neutral-400">
          Higher difficulty tiers introduce deadlier hazards with distinct patterns.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {hazards.map((h) => {
          const Icon = h.icon;
          return (
            <div
              key={h.title}
              className="flex items-center gap-5 p-5 rounded-xl border border-white/10 bg-neutral-950 hover:border-white/20 transition-colors"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center">
                <Icon className={`h-6 w-6 ${h.iconColor}`} strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 mb-1">
                  <h3 className="text-base font-medium text-white">{h.title}</h3>
                  <span className="text-xs text-neutral-500">{h.tag}</span>
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed">{h.desc}</p>
              </div>
              <div className="flex-shrink-0 hidden sm:flex flex-col items-end pl-4 border-l border-white/10 min-w-[96px]">
                <span className="text-xs text-neutral-500">Spawns</span>
                <span className="text-sm font-medium text-white">{h.tier}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
