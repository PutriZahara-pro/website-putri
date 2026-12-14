import type { Metadata } from "next";
import AboutView from "./AboutView";

export const metadata: Metadata = {
  title: "About — Putri Zahara, Concept Artist & Illustrator",
  description: "Putri Zahara, concept artist et illustratrice, 4ème année au Gaming Campus Lyon. En recherche d'alternance et de stage.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutView />;
}
