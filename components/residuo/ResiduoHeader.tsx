"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Shared header for the Resíduo Certo section.
 * Desktop: navigation link on the left, logo centered, extra info on the right.
 * Mobile: logo on top (centered), left/right content stacked below.
 */
export default function ResiduoHeader({
  left,
  right,
}: {
  left?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }}
      className="relative z-20 mx-auto max-w-6xl px-6 pt-7"
    >
      <div className="flex flex-col items-center gap-5 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4">
        {/* Left nav */}
        <nav className="order-2 flex flex-wrap items-center justify-center gap-3 sm:order-1 sm:justify-start">
          {left}
        </nav>

        {/* Logo — top-center on mobile, centered on desktop */}
        <div className="order-1 flex justify-center sm:order-2">
          <Link
            href="/"
            className="opacity-90 transition-opacity duration-300 hover:opacity-100"
            aria-label="Inovate — voltar ao site"
          >
            <Image
              src="/assets/logo-dark.png"
              alt="Inovate"
              width={200}
              height={50}
              priority
              className="h-10 w-auto sm:h-[3.25rem]"
            />
          </Link>
        </div>

        {/* Right content */}
        <div className="order-3 flex flex-wrap items-center justify-center gap-3 sm:justify-end">
          {right}
        </div>
      </div>
    </motion.header>
  );
}
