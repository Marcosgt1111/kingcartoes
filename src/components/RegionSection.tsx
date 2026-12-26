import Reveal from "@/components/Reveal";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/data";

/** Posições reais (longitude, latitude) projetadas no viewBox 1000 x 800. */
const project = (lon: number, lat: number) => ({
  x: Math.round((lon + 46.1) * 800),
  y: Math.round((-22.48 - lat) * 868),
});

const cities = [
  { name: "Jacareí", ...project(-45.966, -23.305) },
  { name: "São José dos Campos", ...project(-45.887, -23.179) },
  { name: "Taubaté", ...project(-45.555, -23.026) },
  { name: "Pindamonhangaba", ...project(-45.461, -22.924) },
  { name: "Guaratinguetá", ...project(-45.193, -22.816) },
  { name: "Lorena", ...project(-45.125, -22.731) },
  { name: "Cruzeiro", ...project(-44.963, -22.577) },
];

/** Curvas de nível ilustrativas das serras que cercam o vale. */
const ridge = (offset: number, seed: number) => {
  const points = Array.from({ length: 15 }, (_, i) => {
    const t = i / 14;
    const wave = Math.sin(t * 9 + seed) * 16 + Math.sin(t * 21 + seed * 2) * 7;
    return [
      Math.round(-60 + t * 1120 + (offset + wave) * 0.6),
      Math.round(830 - t * 830 + (offset + wave) * 0.8),
    ];
  });
  return `M${points.map((p) => p.join(" ")).join("L")}`;
};

const ridges = [-420, -365, -315, -270, -230, -195, 190, 225, 265, 310, 360, 415];

const facts = [
  { title: "Entrega em até 48h", text: "Imprimimos com qualidade e entregamos rápido na região." },
  { title: "Orçamento sem compromisso", text: "Fale pelo WhatsApp ou formulário e receba sua proposta." },
  { title: "Na região desde 2019", text: "Mais de 500 clientes atendidos no Vale do Paraíba." },
];

const RegionSection = () => (
  <section aria-labelledby="regiao" className="overflow-x-clip bg-[#0f0e0c] py-20 md:py-28">
    <div className="container-page grid items-center gap-12 lg:grid-cols-[5fr_7fr]">
      <Reveal>
        <h2 id="regiao" className="title-lg">
          Impresso no Vale, entregue no Vale
        </h2>
        <ul className="mt-9 space-y-7">
          {facts.map((fact) => (
            <li key={fact.title}>
              <h3 className="text-[19px] font-semibold text-white">{fact.title}</h3>
              <p className="mt-1 max-w-[440px] text-[16px] leading-relaxed">{fact.text}</p>
            </li>
          ))}
        </ul>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-dark mt-9">
          Falar no {WHATSAPP_DISPLAY}
        </a>
      </Reveal>

      <Reveal>
        <svg viewBox="0 0 1000 800" role="img" aria-label="Mapa do Vale do Paraíba, de Jacareí a Cruzeiro" className="w-full">
          {ridges.map((offset, i) => (
            <path
              key={offset}
              d={ridge(offset, i * 0.35)}
              fill="none"
              stroke="#c9a84c"
              strokeOpacity={0.12 + 0.05 * (i < 6 ? i : 11 - i)}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          ))}
          <polyline
            points={cities.map((c) => `${c.x},${c.y}`).join(" ")}
            className="route"
            fill="none"
            stroke="#c9a84c"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {cities.map((city) => (
            <g key={city.name}>
              <circle cx={city.x} cy={city.y} r="9" fill="#c9a84c" stroke="#0f0e0c" strokeWidth="4" />
              <text
                x={city.x > 700 ? city.x - 22 : city.x + 22}
                y={city.x > 700 ? city.y - 6 : city.y + 18}
                textAnchor={city.x > 700 ? "end" : "start"}
                className="fill-white text-[34px] font-medium md:text-[24px]"
                stroke="#0f0e0c"
                strokeWidth="7"
                paintOrder="stroke"
              >
                {city.name}
              </text>
            </g>
          ))}
        </svg>
      </Reveal>
    </div>
  </section>
);

export default RegionSection;
