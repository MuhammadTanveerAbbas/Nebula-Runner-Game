import { Shield, Clock, Flame, Crosshair } from "lucide-react";

const features = [
  {
    icon: Shield,
    iconColor: "text-blue-400",
    title: "Energy shield",
    desc: "Absorb one asteroid or laser hit and keep your active combo streak alive.",
  },
  {
    icon: Clock,
    iconColor: "text-purple-400",
    title: "Slow motion",
    desc: "Cut hazard speed in half for tighter dodging through dense asteroid waves.",
  },
  {
    icon: Flame,
    iconColor: "text-orange-400",
    title: "5× combo chain",
    desc: "Chain orb pickups before the timer resets to multiply your score up to 5×.",
  },
  {
    icon: Crosshair,
    iconColor: "text-rose-400",
    title: "Sweeping lasers",
    desc: "Horizontal beams telegraph for 1.5 seconds before firing in Hard mode.",
  },
];

export default function Features() {
  return (
    <section id="features" className="w-full max-w-6xl mx-auto px-4 py-16 sm:py-20">
      <div className="max-w-xl mb-10 space-y-2">
        <p className="text-sm text-neutral-500">Features</p>
        <h2 className="text-2xl sm:text-3xl font-medium font-headline text-white tracking-tight">
          Built for fast survival
        </h2>
        <p className="text-sm sm:text-base text-neutral-400">
          Every run mixes responsive movement, tactical power-ups, and escalating hazards.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map(({ icon: Icon, iconColor, title, desc }) => (
          <div
            key={title}
            className="bg-neutral-950 p-6 rounded-xl border border-white/10 hover:border-white/20 transition-colors"
          >
            <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-white/10 flex items-center justify-center mb-4">
              <Icon className={`h-5 w-5 ${iconColor}`} strokeWidth={1.5} />
            </div>
            <h3 className="text-base font-medium text-white mb-1.5">{title}</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
