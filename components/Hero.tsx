import { FadeIn } from "@/components/motion";

const CTA = "Solicitar diagnóstico gratuito";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#EAF0F5] bg-[radial-gradient(1200px_520px_at_78%_-10%,rgba(18,166,107,0.14),transparent_60%),linear-gradient(180deg,#F4F8FB_0%,#ffffff_100%)]">
      <FadeIn className="relative mx-auto max-w-[1080px] px-7 pb-[60px] pt-[92px] text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3.5 py-[7px] text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
          <span className="h-[7px] w-[7px] rounded-full bg-accent" />
          Consultoria ambiental para indústrias
        </span>
        <h1 className="mx-auto mt-[22px] max-w-[16ch] font-sora text-[clamp(38px,5.6vw,68px)] font-extrabold leading-[1.04] tracking-[-0.02em] text-navy">
          +200 indústrias em conformidade ambiental. A sua pode ser a próxima.
        </h1>
        <p className="mx-auto mt-[22px] max-w-[56ch] text-pretty text-[clamp(16px,1.6vw,19px)] leading-[1.55] text-muted">
          Consultoria ambiental especializada em indústrias: garantimos
          legalidade, reduzimos riscos e transformamos exigências ambientais em
          eficiência operacional.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <a
            href="#contato"
            className="inline-flex items-center gap-[9px] rounded-xl bg-navy px-[30px] py-4 text-base font-bold text-white shadow-[0_12px_30px_-12px_rgba(0,38,75,0.55)] transition-transform hover:-translate-y-0.5"
          >
            {CTA}
            <span className="text-lg leading-none">→</span>
          </a>
          <a
            href="#solucao"
            className="inline-flex items-center gap-[9px] rounded-xl border-[1.5px] border-[#CBD8E3] bg-white px-7 py-4 text-base font-bold text-navy transition-colors hover:border-navy"
          >
            Como funciona
          </a>
        </div>
        <p className="mt-4 text-[13.5px] tracking-[0.02em] text-[#76889A]">
          Atendimento personalizado &nbsp;•&nbsp; Sem compromisso
        </p>
      </FadeIn>

      <FadeIn className="mx-auto max-w-[1200px] px-7">
        <div className="h-[clamp(220px,30vw,340px)] overflow-hidden rounded-t-[20px] border border-b-0 border-[#DCE6EE]">
          <img
            src="/assets/eta.jpg"
            alt="Estação de tratamento de efluentes"
            className="h-full w-full object-cover"
          />
        </div>
      </FadeIn>
    </section>
  );
}
