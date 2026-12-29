import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Game Over",
  robots: { index: false, follow: false },
};

export default function GameOverLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
