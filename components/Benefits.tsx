const benefits = [
  {
    title: "Atendimento personalizado",
    text: "Você não fala com um call center. Fala com quem entende a fundo a sua operação.",
  },
  {
    title: "Foco nas suas necessidades",
    text: "Cada recomendação é pensada para o seu contexto, não copiada de um modelo padrão.",
  },
  {
    title: "Pensamento estratégico",
    text: "Você para de apagar incêndio e passa a antecipar riscos antes que virem problema.",
  },
  {
    title: "Redução de custos",
    text: "Conformidade deixa de ser só obrigação e passa a gerar economia real, como no reuso de água tratada.",
  },
  {
    title: "Facilidade e conveniência",
    text: "Menos tempo da sua equipe interna perdido tentando decifrar legislação técnica.",
  },
  {
    title: "Redução de estresse",
    text: "Você dorme sabendo que a operação está protegida contra riscos legais e reputacionais.",
  },
];

import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

export default function Benefits() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-[1120px] px-7 py-24">
        <FadeIn className="max-w-[640px]">
          <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent">
            O que muda para você
          </span>
          <h2 className="mt-3.5 font-sora text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.14] tracking-[-0.02em] text-white">
            Menos incêndio para apagar. Mais controle sobre a operação.
          </h2>
        </FadeIn>
        <Stagger className="mt-12 grid gap-x-10 gap-y-6 md:grid-cols-3">
          {benefits.map((b) => (
            <StaggerItem
              key={b.title}
              className="border-t-2 border-white/[0.14] pt-5"
            >
              <h3 className="m-0 font-sora text-[18px] font-bold text-white">
                {b.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.6] text-[#A9C0D6]">
                {b.text}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
