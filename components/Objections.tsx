const objections = [
  {
    label: "“É caro…”",
    answer:
      "Começamos com um diagnóstico que mostra exatamente onde está o risco e o potencial de economia — para você decidir com dados na mão, não com achismo.",
  },
  {
    label: "“Traz retorno?”",
    answer:
      "Cada real investido em conformidade evita multas, embargos e paradas de produção — e, muitas vezes, gera economia direta, como no reuso de efluentes.",
  },
  {
    label: "“É complexo…”",
    answer:
      "Exatamente por isso existimos. Você não precisa entender de legislação ambiental. Precisa de quem entenda por você.",
  },
  {
    label: "“É burocrático…”",
    answer:
      "Nosso trabalho é justamente reduzir a burocracia que sobra na sua mesa. Cuidamos do processo para sua equipe focar na operação.",
  },
  {
    label: "“Nem sei do que preciso…”",
    answer:
      "Não tem problema. O primeiro passo é um diagnóstico — a partir dele, definimos juntos o que realmente faz sentido para sua indústria.",
  },
];

import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

export default function Objections() {
  return (
    <section className="mx-auto max-w-[960px] px-7 py-24">
      <FadeIn className="mx-auto mb-12 max-w-[640px] text-center">
        <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
          Antes que você pense…
        </span>
        <h2 className="mt-3.5 font-sora text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.14] tracking-[-0.02em] text-navy">
          As dúvidas honestas — e as respostas diretas.
        </h2>
      </FadeIn>
      <Stagger className="flex flex-col gap-[18px]">
        {objections.map((o) => (
          <StaggerItem
            key={o.label}
            className="grid items-start gap-5 rounded-[14px] border border-line bg-soft p-6 sm:grid-cols-[auto_1fr]"
          >
            <span className="whitespace-nowrap font-sora text-base font-bold text-danger">
              {o.label}
            </span>
            <p className="m-0 text-[15.5px] leading-[1.6] text-[#33475B]">
              {o.answer}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
