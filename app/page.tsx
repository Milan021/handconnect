import type { Metadata } from "next";
import { LandingEditorial } from "@/components/landing/LandingEditorial";

export const metadata: Metadata = {
  title: "HandballConnect — La plateforme des transferts du handball français",
  description:
    "Joueuses et joueurs, clubs : carte vivante vérifiée, mercato en direct, pipeline de recrutement et reconversion. Le réseau du handball français.",
};

export default function HomePage() {
  return <LandingEditorial />;
}
