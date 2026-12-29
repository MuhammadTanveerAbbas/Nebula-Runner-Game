import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Play Nebula Runner",
  description:
    "Play the endless space runner in your browser. Steer with the mouse, finger or D-pad, dodge asteroids and black holes, collect orbs and power-ups, and climb four difficulty tiers from EASY to INSANE. Free, no sign-up.",
  alternates: { canonical: "/game" },
  openGraph: {
    url: "/game",
  },
};

export default function GameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
