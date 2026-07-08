const links = [
  { href: "#solucao", label: "Soluções" },
  { href: "#resultados", label: "Resultados" },
  { href: "#faq", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-navy-deep text-white">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-7 px-7 py-12">
        <img
          src="/assets/logo-white.png"
          alt="Inovate"
          className="h-10 w-auto"
        />
        <div className="flex flex-wrap gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#A9C0D6] hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
        <span className="text-[13px] text-[#5E7690]">
          © 2026 Inovate • Soluções em Processos Ambientais e Industriais
        </span>
      </div>
    </footer>
  );
}
