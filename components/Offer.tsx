const CTA = "Solicitar diagnóstico gratuito";

const included = [
  "Diagnóstico da situação ambiental atual",
  "Levantamento de riscos e não-conformidades",
  "Plano de ação estratégico e priorizado",
  "Acompanhamento técnico especializado",
  "Suporte contínuo em conformidade legal",
];

import { FadeIn } from "@/components/motion";

export default function Offer() {
  return (
    <section className="border-y border-[#EAF0F5] bg-soft">
      <div className="mx-auto max-w-[1000px] px-7 py-[92px]">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <FadeIn>
            <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
              A oferta
            </span>
            <h2 className="mt-3.5 font-sora text-[clamp(26px,3.2vw,36px)] font-bold leading-[1.16] tracking-[-0.02em] text-navy">
              Sem preço fechado. Diagnóstico e proposta sob medida.
            </h2>
            <p className="mt-4 text-base leading-[1.6] text-muted">
              Como cada indústria tem uma realidade diferente, desenhamos o
              escopo a partir do seu cenário real.
            </p>
            <p className="mt-[22px] border-t border-[#DCE6EE] pt-5 text-sm text-[#76889A]">
              Modelo: <strong className="text-[#33475B]">contrato contínuo</strong>{" "}
              ou <strong className="text-[#33475B]">serviço pontual</strong>,
              conforme o escopo do projeto.
            </p>
          </FadeIn>

          <FadeIn className="rounded-[18px] border border-line bg-white p-[34px] shadow-[0_30px_60px_-40px_rgba(0,38,75,0.5)]">
            <div className="flex flex-col gap-4">
              {included.map((item) => (
                <div key={item} className="flex items-start gap-[13px]">
                  <span className="flex-none text-lg font-extrabold leading-[1.3] text-accent">
                    ✓
                  </span>
                  <span className="text-[15.5px] leading-[1.4] text-[#33475B]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <a
              href="https://wa.me/5554991100819"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[26px] flex items-center justify-center gap-[9px] rounded-xl bg-navy px-6 py-[15px] text-[15.5px] font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              {CTA} <span className="text-[17px]">→</span>
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
