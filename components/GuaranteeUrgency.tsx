import { Stagger, StaggerItem } from "@/components/motion";

export default function GuaranteeUrgency() {
  return (
    <section className="mx-auto max-w-[1120px] px-7 pb-24">
      <Stagger className="grid gap-[22px] md:grid-cols-2">
        <StaggerItem className="rounded-[18px] border-[1.5px] border-accent bg-[linear-gradient(180deg,rgba(18,166,107,0.06),rgba(255,255,255,0))] p-9">
          <span className="inline-flex items-center gap-2 font-sora text-sm font-bold text-accent-dark">
            <span className="h-[9px] w-[9px] rounded-full bg-accent" /> Nossa
            garantia
          </span>
          <h3 className="mt-3.5 font-sora text-[22px] font-bold leading-[1.25] text-navy">
            Transparência em cada etapa.
          </h3>
          <p className="mt-3 text-base leading-[1.6] text-muted">
            Se durante o diagnóstico inicial identificarmos que não há um caminho
            claro de valor para a sua indústria, seremos os primeiros a dizer —
            sem custo e sem compromisso.
          </p>
        </StaggerItem>
        <StaggerItem className="rounded-[18px] border border-line bg-navy p-9 text-white">
          <span className="inline-flex items-center gap-2 font-sora text-sm font-bold text-accent">
            O custo de adiar
          </span>
          <h3 className="mt-3.5 font-sora text-[22px] font-bold leading-[1.25] text-white">
            Cada mês sem diagnóstico é um mês de exposição.
          </h3>
          <p className="mt-3 text-base leading-[1.6] text-[#A9C0D6]">
            Um mês a mais de risco que poderia estar sendo mitigado — ou de
            oportunidade de economia que não está sendo aproveitada. Atendemos um
            número limitado de novos projetos por trimestre para garantir
            atendimento personalizado.
          </p>
        </StaggerItem>
      </Stagger>
    </section>
  );
}
