"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import type { ContainerInfo } from "@/app/residuo-certo/data";
import ContainerIllustration from "./ContainerIllustration";
import ResiduoHeader from "./ResiduoHeader";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ResiduoHub({
  containers,
}: {
  containers: ContainerInfo[];
}) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070B12] text-white">
      {/* ambient glows */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(18,166,106,0.22), transparent)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <ResiduoHeader
        left={
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-manrope text-sm text-slate-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 10H4m0 0 5-5m-5 5 5 5" />
            </svg>
            Voltar ao site
          </Link>
        }
        right={
          <Link
            href="/residuo-certo"
            className="font-sora text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 transition-colors duration-300 hover:text-emerald-300 sm:text-xs"
          >
            Resíduo Certo
          </Link>
        }
      />

      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-20">
        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-manrope text-sm text-emerald-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Resíduo Certo
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mx-auto mt-6 max-w-3xl font-sora text-4xl font-800 font-extrabold leading-tight sm:text-5xl"
          >
            Cada resíduo tem um{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
              contêiner certo
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-2xl font-manrope text-lg text-slate-400"
          >
            Aprenda em poucos minutos como separar seus resíduos e usar cada
            contêiner da forma correta. Escolha uma cor e veja o que pode, o que
            não pode e um vídeo rápido explicando tudo.
          </motion.p>
        </motion.div>

        <motion.div
          variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } } }}
          initial="hidden"
          animate="visible"
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {containers.map((c) => (
            <motion.div key={c.slug} variants={fadeUp}>
              <Link
                href={`/residuo-certo/${c.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.07]"
              >
                <div
                  className="pointer-events-none absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full blur-3xl opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: c.glow }}
                />
                <div className="relative mx-auto w-28 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2">
                  <ContainerIllustration
                    color={c.color}
                    colorDark={c.colorDark}
                    className="w-full"
                  />
                </div>
                <div className="relative mt-5">
                  <p
                    className="font-manrope text-xs font-semibold uppercase tracking-widest"
                    style={{ color: c.color }}
                  >
                    {c.category}
                  </p>
                  <h2 className="mt-1 font-sora text-xl font-bold">{c.label}</h2>
                  <p className="mt-2 font-manrope text-sm leading-relaxed text-slate-400">
                    {c.tagline}
                  </p>
                </div>
                <span className="relative mt-auto inline-flex items-center gap-1.5 pt-5 font-manrope text-sm font-semibold text-slate-300 transition-colors group-hover:text-white">
                  Aprender a usar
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
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.9, duration: 0.8 } }}
          className="mt-16 text-center font-manrope text-sm text-slate-500"
        >
          Separar corretamente é o primeiro passo para uma cidade mais limpa. ♻
        </motion.p>
      </section>
    </main>
  );
}
