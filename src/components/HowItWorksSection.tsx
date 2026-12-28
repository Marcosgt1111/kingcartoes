"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import BusinessCard from "@/components/BusinessCard";
import Reveal from "@/components/Reveal";
import { steps } from "@/lib/data";

const Bubble = ({ mine = false, children }: { mine?: boolean; children: ReactNode }) => (
  <p
    className={`max-w-[84%] rounded-xl px-4 py-3 text-left text-[15px] leading-snug md:text-[16px] ${
      mine ? "ml-auto rounded-br-sm bg-gold text-[#14100a]" : "rounded-bl-sm bg-[#2a2824] text-white"
    }`}
  >
    {children}
  </p>
);

const QuoteVisual = () => (
  <div className="flex w-full flex-col gap-3 rounded-lg bg-[#1b1711] p-4 md:p-6">
    <div className="mb-2 flex items-center gap-3 border-b border-white/10 pb-4">
      <Image src="/images/site/king-of-the-kings.svg" alt="" width={470} height={530} className="h-12 w-auto" />
      <span className="text-[16px] font-semibold text-white">King Cartões</span>
    </div>
    <Bubble mine>Olá! Preciso de cartões de visita para a minha empresa.</Bubble>
    <Bubble>Claro! Prefere verniz, fosco ou soft touch?</Bubble>
    <Bubble mine>Soft touch. Vocês ajustam a arte?</Bubble>
    <Bubble>Sim, nossa equipe cria ou ajusta o layout para você.</Bubble>
  </div>
);

const cropMarks = [
  "left-0 top-0 border-l border-t",
  "right-0 top-0 border-r border-t",
  "left-0 bottom-0 border-l border-b",
  "right-0 bottom-0 border-r border-b",
];

const ProofVisual = () => (
  <div className="w-full rounded-lg bg-[#e9e4d8] p-4 md:p-6">
    <div className="relative p-5 md:p-8">
      {cropMarks.map((mark) => (
        <span key={mark} className={`absolute h-4 w-4 border-[#14100a] md:h-6 md:w-6 ${mark}`} aria-hidden />
      ))}
      <BusinessCard />
    </div>
    <div className="mt-3 flex items-center justify-between gap-4 text-[14px] text-[#3b362b] md:text-[15px]">
      <span className="flex gap-1" aria-hidden>
        {["#00a0dc", "#e0007a", "#ffe600", "#14100a"].map((ink) => (
          <span key={ink} className="h-5 w-5 rounded-full" style={{ background: ink }} />
        ))}
      </span>
      <span>Prova para aprovação</span>
    </div>
  </div>
);

const DeliveryVisual = () => (
  <div className="w-full rounded-lg bg-[linear-gradient(165deg,#e3c182,#a87b34)] p-6 md:p-10">
    <div className="relative mx-auto aspect-square w-full max-w-[400px]">
      <Image
        src="/images/site/cartaodevisita.webp"
        alt="Pilha de cartões de visita da King of the Kings prontos para entrega"
        fill
        sizes="400px"
        className="object-contain drop-shadow-[0_20px_18px_rgba(0,0,0,0.35)]"
      />
    </div>
  </div>
);

const visuals = [<QuoteVisual key="q" />, <ProofVisual key="p" />, <DeliveryVisual key="d" />];
const widths = ["max-w-[520px]", "max-w-[720px]", "max-w-[560px]"];
const verbs = ["Orçamento", "Arte", "Entrega"];

const HowItWorksSection = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + steps.length) % steps.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="como-funciona" className="container-page py-20 md:py-28">
      <Reveal>
        <h2 className="title-lg">Simples do orçamento à entrega</h2>
        <p className="mt-3 max-w-[560px] text-[17px] leading-relaxed">
          Três passos para colocar sua marca na rua com qualidade profissional.
        </p>

        <div role="tablist" aria-label="Etapas" onKeyDown={onKey} className="mt-10 grid grid-cols-3 gap-2 md:gap-4">
          {steps.map((step, index) => (
            <button
              key={step.title}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              id={`etapa-${index}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls="etapa-painel"
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              className={`flex flex-col justify-start border-t-2 pt-4 text-left transition-colors duration-300 ${
                index === active ? "border-gold" : "border-white/15 hover:border-white/40"
              }`}
            >
              <span
                className={`flex items-center justify-between gap-2 pr-1 text-[clamp(17px,2.6vw,34px)] font-semibold tracking-[-0.02em] ${
                  index === active ? "text-white" : "text-[#98948a]"
                }`}
              >
                {verbs[index]}
                {index < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1d1b17] text-gold md:flex"
                  >
                    <svg viewBox="0 0 20 20" className="w-4">
                      <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </span>
                )}
              </span>
              <span className="mt-2 hidden text-[16px] leading-relaxed text-[#b8b4aa] md:block">{step.desc}</span>
            </button>
          ))}
        </div>

        <p className="mt-5 min-h-[52px] text-[16px] leading-relaxed md:hidden">{steps[active].desc}</p>

        <div
          id="etapa-painel"
          role="tabpanel"
          aria-labelledby={`etapa-${active}`}
          className="relative mt-4 flex min-h-[480px] items-center justify-center overflow-hidden rounded-[14px] p-4 md:mt-10 md:min-h-[640px] md:p-10"
        >
          <Image
            src="/images/site/savana.webp"
            alt=""
            fill
            loading="eager"
            sizes="(max-width: 768px) 1100px, 1360px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/25" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className={`relative w-full ${widths[active]}`}
            >
              <div className="glass">{visuals[active]}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
};

export default HowItWorksSection;
