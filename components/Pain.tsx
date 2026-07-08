const pains = [
  "Recebeu uma notificação e não sabia exatamente o que fazer primeiro.",
  "Ficou em dúvida se a operação está realmente dentro dos padrões exigidos.",
  "Perdeu tempo de equipe interna tentando interpretar legislação em constante mudança.",
  "Pagou caro por soluções genéricas, que não entendiam a realidade da sua operação.",
  "Descobriu tarde demais uma exigência que já deveria ter sido cumprida.",
  "Sabe que existe risco, mas não sabe o tamanho real dele.",
];

import { FadeIn, Stagger, StaggerItem } from "@/components/motion";

export default function Pain() {
  return (
    <section className="border-y border-[#EAF0F5] bg-soft">
      <div className="mx-auto max-w-[1120px] px-7 py-[92px]">
        <FadeIn className="max-w-[640px]">
          <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
            Talvez você reconheça
          </span>
          <h2 className="mt-3.5 font-sora text-[clamp(28px,3.6vw,40px)] font-bold leading-[1.14] tracking-[-0.02em] text-navy">
            Se você é gestor(a) de uma indústria, provavelmente já passou por
            isso.
          </h2>
        </FadeIn>
        <Stagger className="mt-10 grid gap-4 md:grid-cols-2">
          {pains.map((p) => (
            <StaggerItem
              key={p}
              className="flex items-start gap-4 rounded-[14px] border border-line bg-white px-6 py-[22px]"
            >
              <span className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-[9px] bg-[#FBEBE9] text-lg font-extrabold text-danger">
                !
              </span>
              <p className="m-0 text-base leading-[1.5] text-[#33475B]">{p}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
