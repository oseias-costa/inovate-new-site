import { Stagger, StaggerItem } from "@/components/motion";

const stats = [
  { value: "+400", unit: "", label: "Empreendimentos assessorados" },
  { value: "+40 Mi", unit: "m³", label: "Efluente tratado nos padrões" },
  { value: "+2 Mi", unit: "m³", label: "Efluente reusado" },
  { value: "100", unit: "%", label: "Projetos sob medida" },
];

export default function StatsBar() {
  return (
    <section id="resultados" className="bg-navy text-white">
      <Stagger className="mx-auto grid max-w-[1160px] grid-cols-2 gap-5 px-7 py-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <StaggerItem
            key={s.label}
            className={
              i < 3
                ? "border-r border-white/[0.14] pr-4"
                : "pr-4 md:border-r-0"
            }
          >
            <div className="font-sora text-[clamp(28px,3.4vw,42px)] font-extrabold tracking-[-0.02em]">
              {s.value}
              {s.unit && (
                <span className="text-[0.5em] font-bold text-accent">
                  {s.unit}
                </span>
              )}
            </div>
            <div className="mt-1.5 text-[13px] uppercase tracking-[0.06em] leading-[1.4] text-[#A9C0D6]">
              {s.label}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
