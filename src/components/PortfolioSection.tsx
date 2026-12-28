"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import type { KeyboardEvent } from "react";
import Reveal from "@/components/Reveal";
import { portfolio } from "@/lib/data";

/* A lista é duplicada para o loop não abrir vazio em telas largas. */
const slides = [...portfolio, ...portfolio];

const PortfolioSection = () => {
  const [viewport, api] = useEmblaCarousel(
    {
      loop: true,
      dragFree: true,
      skipSnaps: true,
      align: "center",
      breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
    },
    [WheelGesturesPlugin({ forceWheelAxis: "x" })]
  );

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") api?.scrollNext();
    else if (e.key === "ArrowLeft") api?.scrollPrev();
    else return;
    e.preventDefault();
  };

  return (
    <section id="portfolio" className="relative overflow-hidden py-20 md:py-28">
      <div className="gold-lines" aria-hidden />
      <Reveal className="relative">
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
                onClick={() => (direction === 1 ? api?.scrollNext() : api?.scrollPrev())}
                aria-label={direction === 1 ? "Próximo trabalho" : "Trabalho anterior"}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-ink text-white transition-colors duration-200 hover:border-gold hover:text-gold"
              >
                <svg viewBox="0 0 20 20" className={`w-5 ${direction === -1 ? "rotate-180" : ""}`} aria-hidden>
                  <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        <div
          ref={viewport}
          role="region"
          aria-label="Portfólio"
          tabIndex={0}
          onKeyDown={onKey}
          className="mt-10 cursor-grab overflow-hidden active:cursor-grabbing"
        >
          <ul className="flex touch-pan-y select-none">
            {slides.map((item, index) => (
              <li
                key={index}
                aria-hidden={index >= portfolio.length}
                className="mx-2 w-[78%] max-w-[400px] shrink-0 sm:w-[360px] lg:w-[400px]"
              >
                <figure className="rounded-[14px] border border-white/10 bg-[#1b1711] p-2 transition-colors duration-300 hover:border-gold/50">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[radial-gradient(circle_at_50%_110%,#6b431c,#241a10_55%,#171310)]">
                    <Image
                      src={item.image}
                      alt={index < portfolio.length ? item.label : ""}
                      fill
                      sizes="400px"
                      draggable={false}
                      className="object-contain p-8"
                    />
                  </div>
                  <figcaption className="px-3 py-4 text-[17px] font-medium text-white">{item.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
};

export default PortfolioSection;
