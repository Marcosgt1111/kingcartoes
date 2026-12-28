import Reveal from "@/components/Reveal";
import ValleyMap from "@/components/ValleyMap";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/data";

const facts = [
  { title: "Entrega geral", text: "Imprimimos no Vale do Paraíba e cuidamos da entrega do seu pedido." },
  { title: "Orçamento sem compromisso", text: "Fale pelo WhatsApp ou formulário e receba sua proposta." },
  { title: "Na região desde 1998", text: "Impressão profissional para empresas do Vale do Paraíba." },
];

const RegionSection = () => (
  <section aria-labelledby="regiao" className="overflow-x-clip py-20 md:py-28">
    <div className="container-page grid items-center gap-12 lg:grid-cols-[5fr_7fr]">
      <Reveal>
        <h2 id="regiao" className="title-lg">
          Impresso no Vale, com entrega geral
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
        <ValleyMap />
      </Reveal>
    </div>
  </section>
);

export default RegionSection;
