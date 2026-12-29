import type { Metadata } from "next";
import NotFoundScene from "@/components/NotFoundScene";

export const metadata: Metadata = {
  title: "404 - Lost in Space",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundScene />;
}
