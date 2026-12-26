"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { products, WHATSAPP_URL, whatsappLink, type Product } from "@/lib/data";

const words = ["Cartões de visita", "Folhetos", "Banners", "Placas", "Imãs", "Talões", "Wind banner"];

const ProductCard = ({ product }: { product: Product }) => (
  <Reveal>
    <article id={product.slug} data-product className="group">
      <div
        className="relative aspect-[6/5] overflow-hidden rounded-[14px]"
        style={{ background: product.backdrop }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 92vw, 44vw"
          className="object-contain p-[9%] drop-shadow-[0_24px_24px_rgba(0,0,0,0.35)] transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {product.featured && (
          <span className="absolute left-4 top-4 rounded-md bg-[#14100a] px-3 py-1.5 text-[13px] font-semibold text-gold">
            Popular
          </span>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <div>
          <h3 className="title-md">{product.name}</h3>
          <p className="mt-1 text-[16px]">{product.desc}</p>
          <p className="mt-2 text-[16px]">
            a partir de <strong className="font-semibold text-gold">{product.price}</strong>
          </p>
        </div>
        <a
          href={whatsappLink(
            `Olá! Vim pelo site da King Cartões e gostaria de um orçamento de ${product.name}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pedir orçamento de ${product.name}`}
          className="btn-dark !min-h-[46px] !px-5 !text-[15px]"
        >
          Pedir orçamento
        </a>
      </div>
    </article>
  </Reveal>
);

const column = (parity: 0 | 1) =>
  products.map((product, index) =>
    index % 2 === parity ? (
      <div key={product.slug} style={{ order: index + 1 }}>
        <ProductCard product={product} />
      </div>
    ) : null
  );

const ProductsSection = () => {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const cards = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-product]") ?? []);
    let frame = 0;
    // Ativo é o cartão com o centro mais próximo do meio da tela.
    const update = () => {
      frame = 0;
      const distances = cards.map((card) => {
        const rect = card.getBoundingClientRect();
        return Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
      });
      const nearest = cards[distances.indexOf(Math.min(...distances))];
      setActive(products.findIndex((p) => p.slug === nearest?.id));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="produtos" className="overflow-x-clip pb-20 md:pb-28">
      <div className="edge-fade flex overflow-hidden whitespace-nowrap py-6" aria-hidden>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 animate-marquee">
            {words.map((word) => (
              <span
                key={word}
                className="px-8 text-[clamp(30px,4vw,52px)] font-medium tracking-[-0.03em] text-[#4a463d] md:px-12"
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </div>

      <div ref={root} className="container-page mt-12 grid gap-x-10 md:mt-20 lg:grid-cols-[180px_1fr]">
        <nav aria-label="Produtos" className="sticky top-32 hidden self-start lg:block">
          <ul className="border-l border-white/15">
            {products.map((product, index) => (
              <li key={product.slug}>
                <a
                  href={`#${product.slug}`}
                  aria-current={index === active ? "true" : undefined}
                  className={`-ml-px flex min-h-[40px] items-center border-l-2 pl-4 text-[15px] transition-colors duration-300 ${
                    index === active
                      ? "border-gold text-white"
                      : "border-transparent text-[#98948a] hover:text-white"
                  }`}
                >
                  {product.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-10">
          {/* No mobile as colunas somem (contents) e os cartões seguem a ordem da lista. */}
          <div className="contents md:flex md:flex-col md:gap-20">
            <Reveal>
              <div className="flex flex-col justify-center md:min-h-[260px]">
                <h2 className="title-lg">Tudo que sua marca precisa</h2>
                <p className="mt-4 max-w-[420px] text-[17px] leading-relaxed">
                  Impressão de alta qualidade com os melhores preços da região.
                </p>
              </div>
            </Reveal>
            {column(1)}
          </div>
          <div className="contents md:flex md:flex-col md:gap-20">
            {column(0)}
            <div style={{ order: products.length + 1 }}>
              <Reveal>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[220px] flex-col justify-between rounded-[14px] bg-[linear-gradient(160deg,#d8b95c,#a9843a)] p-6 text-[#14100a] md:min-h-[300px] md:p-8"
                >
                  <span className="max-w-[340px] text-balance text-[clamp(24px,2.6vw,34px)] font-semibold leading-[1.1] tracking-[-0.025em]">
                    Não achou o que precisa imprimir?
                  </span>
                  <span className="text-[17px] font-semibold underline-offset-4 group-hover:underline">
                    Pergunte no WhatsApp
                  </span>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
