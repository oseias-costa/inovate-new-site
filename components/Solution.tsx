const pillars = [
  {
    n: "01",
    title: "Conformidade legal",
    text: "Garantimos que sua operação esteja dentro de todas as exigências ambientais aplicáveis, com acompanhamento contínuo das mudanças na legislação.",
  },
  {
    n: "02",
    title: "Eficiência operacional",
    text: "Identificamos onde a gestão ambiental pode reduzir custos reais — como no tratamento e reuso de efluentes.",
  },
  {
    n: "03",
    title: "Identificação de oportunidades",
    text: "Enxergamos, na exigência ambiental, pontos de melhoria que muitas vezes passam despercebidos na rotina da operação.",
  },
];

import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

export default function Solution() {
  return (
    <section id="solucao" className="mx-auto max-w-[1120px] px-7 py-24">
      <FadeIn className="mx-auto max-w-[720px] text-center">
        <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
          Como trabalhamos
        </span>
        <h2 className="mt-3.5 font-sora text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.14] tracking-[-0.02em] text-navy">
          Não entregamos apenas relatórios. Entregamos clareza, estratégia e
          tranquilidade.
        </h2>
        <p className="mt-[18px] text-[17px] leading-[1.6] text-muted">
          Uma abordagem estruturada em três frentes que trabalham juntas — e
          nunca em pacotes genéricos.
        </p>
      </FadeIn>
      <Stagger className="mt-[52px] grid gap-[22px] md:grid-cols-3">
        {pillars.map((p) => (
          <StaggerItem
            key={p.n}
            className="rounded-[16px] border border-line bg-white p-8 shadow-[0_18px_40px_-30px_rgba(0,38,75,0.4)]"
          >
            <div className="font-sora text-[15px] font-extrabold text-accent">
              {p.n}
            </div>
            <h3 className="mt-3.5 font-sora text-[21px] font-bold text-navy">
              {p.title}
            </h3>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-muted">
              {p.text}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
