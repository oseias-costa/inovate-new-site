import Link from "next/link";
import { FadeIn } from "@/components/motion";

export default function ResiduoCertoCta() {
  return (
    <section className="relative overflow-hidden bg-[#070B12] text-white">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(18,166,106,0.22), transparent)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <FadeIn className="relative mx-auto max-w-[820px] px-7 py-24 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-manrope text-sm text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Resíduo Certo
        </span>

        <h2 className="mx-auto mt-6 max-w-2xl font-sora text-[clamp(28px,4vw,44px)] font-extrabold leading-tight">
          Cada resíduo tem um{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
            contêiner certo
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-[56ch] font-manrope text-[17px] leading-relaxed text-slate-400">
          Criamos um guia rápido e visual para ajudar colaboradores e visitantes
          a separar corretamente os resíduos da sua indústria. Descubra o que
          pode e o que não pode em cada contêiner — verde, cinza, marrom e
          laranja — com vídeos explicativos.
        </p>

        <Link
          href="/residuo-certo"
          className="group mt-8 inline-flex items-center gap-2.5 rounded-xl bg-emerald-400 px-8 py-4 font-manrope text-[16px] font-bold text-[#03231a] shadow-[0_18px_40px_-16px_rgba(18,166,107,0.6)] transition-transform hover:-translate-y-0.5"
        >
          Conhecer o Resíduo Certo
          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 10h12m0 0-5-5m5 5-5 5" />
          </svg>
        </Link>
      </FadeIn>
    </section>
  );
}
