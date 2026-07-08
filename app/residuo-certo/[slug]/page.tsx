import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContainerPage from "@/components/residuo/ContainerPage";
import { containers, getContainer } from "../data";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return containers.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const container = getContainer(params.slug);
  if (!container) return {};
  return {
    title: `${container.label} (${container.category}) — Resíduo Certo`,
    description: `${container.tagline} Saiba o que pode e o que não pode ser descartado no ${container.label.toLowerCase()}, com vídeo explicativo.`,
  };
}

export default function Page({ params }: Props) {
  const index = containers.findIndex((c) => c.slug === params.slug);
  if (index === -1) notFound();

  const container = containers[index];
  const prev = containers[(index - 1 + containers.length) % containers.length];
  const next = containers[(index + 1) % containers.length];

  return <ContainerPage container={container} prev={prev} next={next} />;
}
