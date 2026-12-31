import { Mouse, Gamepad2, Star, Trophy } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Mouse,
    iconColor: "text-cyan-400",
    title: "Pilot your ship",
    desc: "Move with your mouse, arrow keys or WASD, or the touch D-pad on mobile.",
  },
  {
    num: "02",
    icon: Gamepad2,
    iconColor: "text-emerald-400",
    title: "Evade hazards",
    desc: "Steer around rotating asteroids, gravity-pulling black holes, and laser beams.",
  },
  {
    num: "03",
    icon: Star,
    iconColor: "text-amber-400",
    title: "Collect orbs and power-ups",
    desc: "Grab orbs for 25 points and pick up Shield, Slow motion, or Invincible drops.",
  },
  {
    num: "04",
    icon: Trophy,
    iconColor: "text-violet-400",
    title: "Build your combo",
    desc: "Keep dodging and collecting to climb up to a 5× multiplier across all four tiers.",
  },
];

export default function HowToPlay() {
  return (
    <section id="how-to-play" className="w-full max-w-6xl mx-auto px-4 py-16 sm:py-20 border-t border-white/10">
      <div className="max-w-xl mb-10 space-y-2">
        <p className="text-sm text-neutral-500">Controls</p>
        <h2 className="text-2xl sm:text-3xl font-medium font-headline text-white tracking-tight">
          How to play
        </h2>
        <p className="text-sm sm:text-base text-neutral-400">
          Simple controls designed to feel crisp on desktop and phone.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {steps.map(({ num, icon: Icon, iconColor, title, desc }) => (
          <div
            key={num}
            className="flex gap-4 p-6 rounded-xl border border-white/10 bg-neutral-950 hover:border-white/20 transition-colors"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center text-neutral-300 font-medium text-sm tabular-nums">
              {num}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${iconColor}`} strokeWidth={1.5} />
                <h3 className="text-base font-medium text-white">{title}</h3>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
