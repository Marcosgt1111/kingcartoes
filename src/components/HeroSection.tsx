import QuickQuote from "@/components/QuickQuote";

const stats = [
  { value: "Desde 1998", label: "no Vale do Paraíba" },
  { value: "Arte", label: "criada ou ajustada" },
  { value: "Entrega", label: "geral" },
];

const HeroSection = () => (
  <section id="inicio" className="container-page pb-10 pt-[128px] text-center md:pb-14 md:pt-[156px]">
    <div className="mx-auto max-w-[1000px] animate-fade-up">
      <h1 className="text-balance text-[clamp(38px,6.4vw,76px)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
        Sua marca com presença que impressiona
      </h1>
      <p className="mx-auto mt-6 max-w-[560px] text-pretty text-[17px] leading-relaxed md:text-[19px]">
        Cartões de visita, banners, panfletos e muito mais. Impressão profissional
        com o melhor preço do Vale do Paraíba.
      </p>

      <QuickQuote />

      <ul className="mt-7 flex flex-wrap items-baseline justify-center gap-x-7 gap-y-2 text-[15px]">
        {stats.map((stat) => (
          <li key={stat.label}>
            <strong className="font-semibold text-gold">{stat.value}</strong> {stat.label}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default HeroSection;
