"use client";

import Image from "next/image";
import { useRef } from "react";
import Reveal from "@/components/Reveal";
import { portfolio } from "@/lib/data";

const PortfolioSection = () => {
  const track = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const list = track.current;
    const card = list?.firstElementChild as HTMLElement | null;
    if (list && card) list.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <section id="portfolio" className="py-20 md:py-28">
      <Reveal>
        <div className="container-page flex items-end justify-between gap-6">
          <div>
            <h2 className="title-lg">Trabalhos que já saíram da gráfica</h2>
            <p className="mt-3 text-[17px]">
              Uma amostra do que produzimos todos os dias para empresas do Vale.
            </p>
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            {([-1, 1] as const).map((direction) => (
              <button
                key={direction}
                type="button"
                onClick={() => move(direction)}
                aria-label={direction === 1 ? "Próximos trabalhos" : "Trabalhos anteriores"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 20 20" className={`w-5 ${direction === -1 ? "rotate-180" : ""}`} aria-hidden>
                  <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        <ul
          ref={track}
          tabIndex={0}
          aria-label="Portfólio"
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 md:scroll-px-8 md:px-8 lg:scroll-px-[max(40px,calc((100vw-1440px)/2+40px))] lg:px-[max(40px,calc((100vw-1440px)/2+40px))]"
        >
          {portfolio.map((item) => (
            <li key={item.label} className="w-[78%] max-w-[400px] shrink-0 snap-start sm:w-[360px] lg:w-[400px]">
              <figure className="rounded-[14px] border border-white/10 bg-[#121110] p-2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[radial-gradient(circle_at_50%_110%,#6b431c,#241a10_55%,#171310)]">
                  <Image src={item.image} alt={item.label} fill sizes="400px" className="object-contain p-8" />
                </div>
                <figcaption className="px-3 py-4 text-[17px] font-medium text-white">{item.label}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
};

export default PortfolioSection;
