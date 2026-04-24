import Carousel3D from "@/components/Carousel3D";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chronos Portfolio | Expérience Narrative Digitale",
  description: "Un portfolio immersif qui retrace l'évolution de mes projets de 2009 à 2024, à travers un carousel cinématique avec effet de profondeur 3D.",
  keywords: ["Next.js", "Tailwind CSS", "Framer Motion", "Portfolio", "Chronologie", "Interactif"],
};

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden selection:bg-white selection:text-black">
      <Carousel3D />
    </main>
  );
}
