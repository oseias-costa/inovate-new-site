const bigStats = [
  {
    value: "+200",
    unit: "",
    label: "empreendimentos assessorados para garantia da legalidade ambiental",
  },
  {
    value: "+20 Mi",
    unit: "m³",
    label: "de efluente tratado e lançado dentro dos padrões",
  },
  {
    value: "+1 Mi",
    unit: " m³",
    label: "de efluente reusado na operação dos clientes",
  },
];

const testimonials = [
  {
    quote:
      "A Inovate demonstrou grande profissionalismo e empatia, que tornaram um serviço bom em um serviço de excelência. Uma empresa que pensa no futuro, deve oferecer três pilares básicos: credibilidade, honestidade e assiduidade. Nestes anos de relacionamento com a Inovate, podemos atestar que esses requisitos sempre foram assumidos com muita dedicação e presteza.",
    name: "Adriano Vieira Palma",
    role: "Secretário de Meio Ambiente do Município de Mato Castelhano",
  },
  {
    quote:
      "A Inovate nos ajudou a otimizar nosso processo de produção de uma maneira ambientalmente responsável e isso teve um impacto significativo em nossos resultados. Eles foram capazes de fornecer soluções criativas que reduziram nossos custos e melhoraram nossa eficiência geral. Ficamos muito satisfeitos com o atendimento personalizado que recebemos e recomendaríamos seus serviços a qualquer pessoa que precise de consultoria ambiental de qualidade.",
    name: "Gilberto Meira Filho",
    role: "CEO Ecoadubos",
  },
  {
    quote:
      "A Inovate Ambiental nos apoiou em um momento crucial de expansão, oferecendo soluções práticas e inovadoras para reduzir impactos ambientais sem comprometer a produtividade. O comprometimento e a seriedade da equipe nos transmitiram confiança desde o início. Hoje, colhemos os frutos dessa parceria com processos mais eficientes e sustentáveis.",
    name: "Pedro Stramari Vargas",
    role: "Gerente de Operações da NeoTerra",
  },
];

import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

export default function SocialProof() {
  return (
    <section className="mx-auto max-w-[1120px] px-7 py-24">
      <FadeIn className="mx-auto max-w-[680px] text-center">
        <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
          Resultados que falam por nós
        </span>
        <h2 className="mt-3.5 font-sora text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.14] tracking-[-0.02em] text-navy">
          Números construídos indústria por indústria.
        </h2>
      </FadeIn>

      <Stagger className="mt-11 grid gap-5 md:grid-cols-3">
        {bigStats.map((s) => (
          <StaggerItem
            key={s.label}
            className="rounded-[16px] border border-line bg-soft p-[30px] text-center"
          >
            <div className="font-sora text-[40px] font-extrabold tracking-[-0.02em] text-navy">
              {s.value}
              {s.unit && (
                <span className="text-[0.45em] text-accent">{s.unit}</span>
              )}
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.5] text-muted">
              {s.label}
            </p>
          </StaggerItem>
        ))}
      </Stagger>

      <Stagger className="mt-5 grid gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <StaggerItem
            key={t.name}
            className="flex flex-col gap-3.5 rounded-[16px] border border-line bg-white p-7"
          >
            <p className="m-0 text-[15px] italic leading-[1.6] text-[#5B7085]">
              “{t.quote}”
            </p>
            <div className="mt-auto flex items-center gap-3">
              <span className="text-[13px] text-[#76889A]">
                {t.name} • {t.role}
              </span>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
