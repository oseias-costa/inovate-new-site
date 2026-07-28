import { FadeIn } from "@/components/motion";

const CTA = "Solicitar diagnóstico gratuito";

export default function FinalCta() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-navy text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(700px_340px_at_85%_120%,rgba(18,166,107,0.28),transparent_60%)]" />
      <FadeIn className="relative mx-auto max-w-[820px] px-7 py-[100px] text-center">
        <h2 className="m-0 font-sora text-[clamp(30px,4.4vw,52px)] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">
          Operar com tranquilidade <span className="text-accent">e</span> com
          eficiência.
        </h2>
        <p className="mx-auto mt-[22px] max-w-[52ch] text-[18px] leading-[1.6] text-[#C5D5E4]">
          As duas coisas podem — e devem — andar juntas. Já ajudamos mais de 200
          empreendimentos a transformar exigência ambiental em vantagem
          estratégica. Vamos conversar sobre o seu?
        </p>
        <a
          href="https://wa.me/5554991100819"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2.5 rounded-xl bg-accent px-9 py-[18px] text-[17px] font-extrabold text-[#03231a] shadow-[0_18px_40px_-16px_rgba(18,166,107,0.6)] transition-transform hover:-translate-y-0.5"
        >
          {CTA} <span className="text-[19px]">→</span>
        </a>
        <p className="mt-4 text-[13.5px] text-[#8FA6BC]">
          Atendimento personalizado &nbsp;•&nbsp; Sem compromisso
        </p>
      </FadeIn>
    </section>
  );
}
