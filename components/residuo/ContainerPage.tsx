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

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.1 } },
};

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      className={className}
    >
      <path d="M5 5l10 10M15 5L5 15" />
    </svg>
  );
}

export default function ContainerPage({
  container,
  prev,
  next,
}: {
  container: ContainerInfo;
  prev: ContainerInfo;
  next: ContainerInfo;
}) {
  const c = container;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070B12] text-white">
      {/* ambient color glow themed by container */}
      <div
        className="pointer-events-none absolute -top-48 left-1/2 h-[620px] w-[920px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background: `radial-gradient(closest-side, ${c.glow}, transparent)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <ResiduoHeader
        left={
          <Link
            href="/residuo-certo"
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
            Todos os contêineres
          </Link>
        }
        right={
          <>
            <Link
              href="/residuo-certo"
              className="font-sora text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 transition-colors duration-300 hover:text-emerald-300 sm:text-xs"
            >
              Resíduo Certo
            </Link>
            <span
              className="hidden rounded-full px-4 py-2 font-manrope text-xs font-bold uppercase tracking-widest sm:inline-block"
              style={{ background: c.glow, color: c.color }}
            >
              {c.category}
            </span>
          </>
        }
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-24">
        {/* hero */}
        <div className="mt-12 grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] sm:mt-16">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="flex items-end gap-6">
              <div className="w-24 shrink-0 animate-floaty sm:w-32">
                <ContainerIllustration
                  color={c.color}
                  colorDark={c.colorDark}
                  className="w-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.45)]"
                />
              </div>
              <div>
                <h1 className="font-sora text-4xl font-extrabold leading-tight sm:text-5xl">
                  {c.label.split(" ")[0]}{" "}
                  <span style={{ color: c.color }}>{c.label.split(" ")[1]}</span>
                </h1>
                <p className="mt-3 font-manrope text-lg text-slate-400">
                  {c.tagline}
                </p>
              </div>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-8 max-w-xl font-manrope text-base leading-relaxed text-slate-300"
            >
              {c.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-5"
            >
              <span
                className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg"
                style={{ background: c.glow }}
              >
                💡
              </span>
              <div>
                <p
                  className="font-manrope text-xs font-bold uppercase tracking-widest"
                  style={{ color: c.color }}
                >
                  Dica rápida
                </p>
                <p className="mt-1 font-manrope text-sm leading-relaxed text-slate-300">
                  {c.tip}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* vertical video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
            }}
            className="mx-auto w-full max-w-[320px]"
          >
            <div
              className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl"
              style={{ boxShadow: `0 24px 80px -20px ${c.glow}` }}
            >
              <div className="aspect-[9/16]">
                <iframe
                  src={`https://www.youtube.com/embed/${c.videoId}`}
                  title={`Como usar o ${c.label}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            </div>
            <p className="mt-4 text-center font-manrope text-xs text-slate-500">
              Assista ao vídeo e veja o {c.label.toLowerCase()} na prática.
            </p>
          </motion.div>
        </div>

        {/* accepts / rejects */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-20 grid gap-6 md:grid-cols-2"
        >
          <motion.div
            variants={fadeUp}
            className="rounded-3xl border border-emerald-400/15 bg-emerald-400/[0.05] p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
                <CheckIcon className="h-5 w-5" />
              </span>
              <h2 className="font-sora text-xl font-bold">Pode descartar</h2>
            </div>
            <ul className="mt-5 space-y-3">
              {c.accepts.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-manrope text-sm leading-relaxed text-slate-300"
                >
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="rounded-3xl border border-red-400/15 bg-red-400/[0.05] p-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-400/15 text-red-400">
                <XIcon className="h-5 w-5" />
              </span>
              <h2 className="font-sora text-xl font-bold">Não pode</h2>
            </div>
            <ul className="mt-5 space-y-3">
              {c.rejects.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-manrope text-sm leading-relaxed text-slate-300"
                >
                  <XIcon className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* prev / next navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
          }}
          viewport={{ once: true }}
          className="mt-16 grid gap-4 sm:grid-cols-2"
        >
          {[
            { info: prev, dir: "Anterior" as const },
            { info: next, dir: "Próximo" as const },
          ].map(({ info, dir }) => (
            <Link
              key={dir}
              href={`/residuo-certo/${info.slug}`}
              className={`group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 ${
                dir === "Próximo" ? "sm:flex-row-reverse sm:text-right" : ""
              }`}
            >
              <div className="w-14 shrink-0 transition-transform duration-300 group-hover:scale-110">
                <ContainerIllustration
                  color={info.color}
                  colorDark={info.colorDark}
                  className="w-full"
                />
              </div>
              <div>
                <p className="font-manrope text-xs uppercase tracking-widest text-slate-500">
                  {dir}
                </p>
                <p className="font-sora text-base font-bold text-white">
                  {info.label}
                </p>
                <p
                  className="font-manrope text-xs font-semibold"
                  style={{ color: info.color }}
                >
                  {info.category}
                </p>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </main>
  );
}
