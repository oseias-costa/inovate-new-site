"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

const faqs = [
  {
    q: "Quanto tempo leva um diagnóstico inicial?",
    a: "Depende da complexidade da operação, mas em geral conseguimos apresentar um panorama inicial em poucas semanas.",
  },
  {
    q: "Atendem indústrias de qualquer porte?",
    a: "Atendemos empresas industriais de diferentes portes e setores, sempre adaptando o escopo à realidade de cada uma.",
  },
  {
    q: "E se identificarem que já estamos irregulares?",
    a: "Nosso trabalho começa exatamente aí: mapear a situação real e construir, junto com você, um plano de regularização com prioridades claras.",
  },
  {
    q: "Como funciona o acompanhamento depois do diagnóstico?",
    a: "Pode ser via contrato contínuo, com acompanhamento constante, ou via projetos pontuais, conforme a necessidade da sua operação.",
  },
  {
    q: "Vocês só cuidam de licenciamento, ou também de eficiência operacional?",
    a: "Os dois. Nosso diferencial é unir conformidade legal a ganhos reais de eficiência, como redução de custo com tratamento e reuso de efluentes.",
  },
  {
    q: "Como é feito o orçamento?",
    a: "Não trabalhamos com tabela fixa. Após entender seu cenário, apresentamos uma proposta personalizada, alinhada ao escopo real do projeto.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="border-t border-[#EAF0F5] bg-soft">
      <div className="mx-auto max-w-[840px] px-7 py-[92px]">
        <FadeIn className="mb-11 text-center">
          <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
            Perguntas frequentes
          </span>
          <h2 className="mt-3.5 font-sora text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.14] tracking-[-0.02em] text-navy">
            Ainda tem dúvidas? Comece por aqui.
          </h2>
        </FadeIn>
        <Stagger className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <StaggerItem
                key={f.q}
                className="overflow-hidden rounded-[14px] border border-line bg-white"
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-[26px] py-[22px] text-left font-sora text-[17px] font-semibold text-navy"
                >
                  <span>{f.q}</span>
                  <span
                    className="flex-none text-[22px] text-accent transition-transform duration-200"
                    style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="m-0 px-[26px] pb-6 text-[15.5px] leading-[1.65] text-muted">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
