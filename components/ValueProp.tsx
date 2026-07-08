import { FadeIn } from "@/components/motion";

export default function ValueProp() {
  return (
    <section className="mx-auto max-w-[1120px] px-7 py-24">
      <div className="grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
        <FadeIn>
          <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
            Por que isso importa
          </span>
          <h2 className="mt-3.5 font-sora text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.14] tracking-[-0.02em] text-navy">
            A conta de um descumprimento vai muito além da multa.
          </h2>
          <p className="mt-5 text-pretty text-[17px] leading-[1.65] text-muted">
            A legislação ambiental brasileira é complexa, muda com frequência e
            as consequências de um descumprimento incluem embargo de operação,
            danos à imagem e paralisação de processos produtivos.
          </p>
          <p className="mt-4 text-pretty text-[17px] leading-[1.65] text-muted">
            Sua equipe já tem trabalho suficiente tocando a operação. Não deveria
            precisar virar especialista em licenciamento, outorga e monitoramento
            para dormir tranquila.
          </p>
          <p className="mt-4 text-pretty text-[17px] font-semibold leading-[1.65] text-ink">
            Mais de 200 empreendimentos já confiaram sua conformidade ambiental à
            nossa equipe. Este pode ser o momento de tirar isso da sua lista de
            preocupações.
          </p>
        </FadeIn>
        <FadeIn className="h-[420px] overflow-hidden rounded-[18px] border border-[#DCE6EE]">
          <img
            src="/assets/assessoria-ambiental.webp"
            alt="Técnico em vistoria de indústria"
            className="h-full w-full object-cover"
          />
        </FadeIn>
      </div>
    </section>
  );
}
