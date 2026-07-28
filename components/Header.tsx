import Link from "next/link";

const CTA = "Área do cliente";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E7EDF3] bg-white/90 backdrop-blur-md backdrop-saturate-150">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-7 py-3.5">
        <img
          src="/assets/logo-navy.png"
          alt="Inovate — Soluções em Processos Ambientais e Industriais"
          className="block h-[38px] w-auto"
        />
        <nav className="flex items-center gap-8">
          <a
            href="#solucao"
            className="hidden text-[14.5px] font-semibold text-[#33475B] hover:text-navy sm:inline"
          >
            Soluções
          </a>
          <a
            href="#resultados"
            className="hidden text-[14.5px] font-semibold text-[#33475B] hover:text-navy sm:inline"
          >
            Resultados
          </a>
          <a
            href="#faq"
            className="hidden text-[14.5px] font-semibold text-[#33475B] hover:text-navy sm:inline"
          >
            Dúvidas
          </a>
          <Link
            href="/residuo-certo"
            className="hidden text-[14.5px] font-semibold text-[#33475B] hover:text-navy sm:inline"
          >
            Resíduo certo
          </Link>
          <a
            href="https://inovate.filequest.com.br/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-[11px] text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            {CTA}
          </a>
        </nav>
      </div>
    </header>
  );
}
