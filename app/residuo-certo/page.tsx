import type { Metadata } from "next";
import ResiduoHub from "@/components/residuo/ResiduoHub";
import { containers } from "./data";

export const metadata: Metadata = {
  title: "Resíduo Certo — Aprenda a usar cada contêiner",
  description:
    "Guia rápido para usar corretamente os contêineres verde, cinza, marrom e laranja. Descubra o que pode e o que não pode em cada um, com vídeos explicativos.",
};

export default function ResiduoCertoPage() {
  return <ResiduoHub containers={containers} />;
}
