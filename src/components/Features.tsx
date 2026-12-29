import { Shield, Clock, Flame, Crosshair } from "lucide-react";

const features = [
  {
    icon: Shield,
    card: "from-blue-500/10 to-blue-600/5 border-blue-500/20 hover:border-blue-500/40",
    iconClass: "text-blue-500",
    title: "Shield",
    desc: "Absorb one hit and keep playing without losing your streak",
  },
  {
    icon: Clock,
    card:
      "from-purple-500/10 to-purple-600/5 border-purple-500/20 hover:border-purple-500/40",
    iconClass: "text-purple-500",
    title: "Slow Motion",
    desc: "Reduce game speed by 50% for precise maneuvering",
  },
  {
    icon: Flame,
    card:
      "from-orange-500/10 to-orange-600/5 border-orange-500/20 hover:border-orange-500/40",
    iconClass: "text-orange-500",
    title: "Combo System",
    desc: "Chain dodges for up to 5x score multiplier",
  },
  {
    icon: Crosshair,
    card:
      "from-red-500/10 to-red-600/5 border-red-500/20 hover:border-red-500/40",
    iconClass: "text-red-500",
    title: "Laser Beams",
    desc: "Dodge sweeping laser strikes that activate in HARD mode",
  },
];

export default function Features() {
  return (
    <section id="features" className="w-full max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
        Game Features
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map(({ icon: Icon, card, iconClass, title, desc }) => (
          <div
            key={title}
            className={`bg-gradient-to-br ${card} p-6 rounded-xl border transition-all`}
          >
            <Icon className={`h-12 w-12 ${iconClass} mb-4`} />
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
