import Link from "next/link";
import Logo from "@/components/Logo";
import { navLinks, products, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/data";

const groups = [
  { title: "Produtos", links: products.map((p) => ({ label: p.name, href: `#${p.slug}` })) },
  { title: "Empresa", links: navLinks.slice(1) },
];

const Footer = () => (
  <footer className="container-page pb-8 pt-16 md:pt-20">
    <div className="grid gap-12 md:grid-cols-[6fr_6fr]">
      <div className="flex flex-col justify-between gap-10">
        <p className="max-w-[560px] text-balance text-[clamp(28px,3.8vw,48px)] font-medium leading-[1.12] tracking-[-0.03em] text-[#98948a]">
          Impressão profissional no Vale do Paraíba desde 2019.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-fit text-[20px] font-semibold text-white transition-colors duration-200 hover:text-gold"
        >
          WhatsApp {WHATSAPP_DISPLAY}
        </a>
      </div>

      <nav aria-label="Rodapé" className="grid grid-cols-2 gap-6">
        {groups.map((group) => (
          <div key={group.title}>
            <h2 className="mb-2 text-[16px] font-semibold text-white">{group.title}</h2>
            {group.links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex min-h-[40px] items-center text-[16px] transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
    </div>

    <div className="mt-16 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-white/15 pt-7 text-[14px]">
      <Logo />
      <p>© 2026 King Cartões. Todos os direitos reservados.</p>
      <p>
        dev by <span className="font-semibold text-gold">Marking</span>
      </p>
    </div>
  </footer>
);

export default Footer;
