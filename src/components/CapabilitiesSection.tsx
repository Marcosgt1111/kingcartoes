"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";
import BusinessCard from "@/components/BusinessCard";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import { products } from "@/lib/data";

const finishes = [
  { id: "verniz", label: "Verniz", note: "Brilho e reflexo marcado." },
  { id: "fosco", label: "Fosco", note: "Sem reflexo, leitura fácil." },
  { id: "soft", label: "Soft touch", note: "Toque aveludado." },
];

const materials = [
  { id: "lona", label: "Lona" },
  { id: "vinil", label: "Vinil" },
  { id: "tecido", label: "Tecido" },
];

const Panel = ({ className = "", delay = 0, children }: { className?: string; delay?: number; children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
    className={`relative overflow-hidden rounded-[14px] bg-[#201b14] ${className}`}
  >
    {children}
  </motion.div>
);

const FinishPanel = () => {
  const [finish, setFinish] = useState(finishes[0]);
  return (
    <Panel className="flex flex-1 flex-col p-6 md:p-7">
      <h3 className="title-md">Acabamentos</h3>
      <p className="mt-1 text-[16px]" aria-live="polite">
        {finish.note}
      </p>
      <div className="relative my-8 overflow-hidden rounded-[5px] shadow-[0_24px_40px_-12px_#000]">
        <BusinessCard />
        {finishes.map((item) => (
          <span key={item.id} className={`finish finish-${item.id}`} data-on={item.id === finish.id} />
        ))}
      </div>
      <div className="mt-auto flex flex-wrap gap-2" role="group" aria-label="Ver acabamento">
        {finishes.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === finish.id}
            onClick={() => setFinish(item)}
            className={`chip ${item.id === finish.id ? "chip-on" : ""}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </Panel>
  );
};

/** Coroa em contorno com alças de edição, como no programa de desenho. */
const nodes = ["left-[3.5%] top-[17%]", "left-[50%] top-[5%]", "left-[95%] top-[17%]", "left-[10.5%] top-[91%]", "left-[86%] top-[91%]"];

const CapabilitiesSection = () => (
  <section aria-labelledby="capacidades" className="overflow-x-clip pb-20 pt-14 md:pb-28 md:pt-20">
    <Marquee words={["Verniz", "Fosco", "Soft touch", "Lona", "Vinil", "Tecido"]} />
    <Reveal className="container-page mt-10 md:mt-20">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col justify-end py-4 md:min-h-[260px] md:pr-6">
            <h2 id="capacidades" className="title-lg">
              Da arte ao acabamento
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed">
              Escolha o material, veja o acabamento e saiba o preço de partida antes de pedir.
            </p>
          </div>
          <FinishPanel />
        </div>

        <div className="flex flex-col gap-4">
          <Panel delay={0.12} className="flex-1 p-6 md:p-7">
            <h3 className="title-md">Preços a partir de</h3>
            <dl className="mt-5">
              {products.map((product) => (
                <div
                  key={product.slug}
                  className="flex min-h-[56px] items-center justify-between gap-4 border-b border-white/10 last:border-0"
                >
                  <dt className="text-[16px]">{product.name}</dt>
                  <dd className="whitespace-nowrap text-[20px] font-semibold tracking-[-0.02em] text-gold">
                    {product.price}
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel delay={0.24} className="p-6 md:p-7">
            <h3 className="title-md">Arte criada ou ajustada</h3>
            <p className="mt-1 text-[16px]">Nossa equipe cuida do layout do seu material.</p>
            <div className="relative mx-auto mb-2 mt-9 w-[82%]" aria-hidden>
              <Image src="/images/site/coroa-contorno.svg" alt="" width={980} height={528} className="h-auto w-full" />
              {nodes.map((node) => (
                <span
                  key={node}
                  className={`absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 border border-[#ecd792] bg-[#201b14] ${node}`}
                />
              ))}
            </div>
          </Panel>
        </div>

        <div className="flex flex-col gap-4 md:col-span-2 md:flex-row lg:col-span-1 lg:flex-col">
          <Panel delay={0.3} className="p-6 md:flex-1 md:p-7 lg:flex-none">
            <h3 className="title-md">Materiais para banner</h3>
            <div className="mt-6 grid grid-cols-3 gap-2">
              {materials.map((material) => (
                <figure key={material.id}>
                  <div className={`h-36 rounded-md mat-${material.id}`} />
                  <figcaption className="mt-2 text-[15px] text-white">{material.label}</figcaption>
                </figure>
              ))}
            </div>
          </Panel>
          <Panel delay={0.42} className="min-h-[420px] flex-1 bg-[linear-gradient(170deg,#c06a2c,#47200d)] p-6 md:p-7">
            <h3 className="title-md">Wind banner</h3>
            <p className="mt-1 max-w-[180px] text-[16px] text-white/90">Sua marca vista de longe, na calçada.</p>
            <div className="absolute bottom-4 right-6 top-6 w-[52%]">
              <Image
                src="/images/site/windbanner.webp"
                alt="Wind banner impresso com base de metal"
                fill
                sizes="260px"
                className="object-contain object-right-bottom"
              />
            </div>
          </Panel>
        </div>
      </div>
    </Reveal>
  </section>
);

export default CapabilitiesSection;
