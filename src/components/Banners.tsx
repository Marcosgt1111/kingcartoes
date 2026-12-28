import Image from "next/image";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import { products, whatsappLink } from "@/lib/data";

const find = (slug: string) => products.find((p) => p.slug === slug)!;
const quote = (name: string) =>
  whatsappLink(`Olá! Vim pelo site da King Cartões e gostaria de um orçamento de ${name}.`);

const headline =
  "text-balance text-[clamp(34px,5.2vw,68px)] font-semibold leading-[1.02] tracking-[-0.04em]";
const darkButton = "btn border-[#14100a] bg-[#14100a] text-white hover:border-white";

/** Faixa dourada do carro-chefe. */
export const CardBanner = () => {
  const card = find("cartao-de-visita");
  return (
    <section aria-label={card.name} className="md:px-6">
      <Reveal>
        <div className="relative grid items-center overflow-hidden bg-[linear-gradient(120deg,#e8c873,#c9a84c_50%,#a07c2c)] text-[#14100a] md:min-h-[520px] md:grid-cols-2 md:rounded-[14px]">
          <Image
            src="/images/site/coroa-escura.svg"
            alt=""
            width={940}
            height={488}
            className="pointer-events-none absolute -bottom-[12%] -right-[8%] h-auto w-[80%] opacity-[0.09]"
          />
          <div className="relative px-5 pb-2 pt-12 md:py-14 md:pl-14 md:pr-0">
            <h2 className={headline}>Seu cartão de visita a partir de {card.price}</h2>
            <p className="mt-5 max-w-[420px] text-[18px] leading-relaxed text-[#2e2512]">
              Verniz, fosco ou soft touch, com a arte criada ou ajustada pela nossa equipe.
            </p>
            <a href={quote(card.name)} target="_blank" rel="noopener noreferrer" className={`${darkButton} mt-8`}>
              Pedir meus cartões
            </a>
          </div>
          <Parallax className="relative h-[340px] md:h-[520px]" distance={26}>
            <Image
              src="/images/site/cartaodevisita.webp"
              alt="Cartões de visita da King of the Kings"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-8 drop-shadow-[0_30px_26px_rgba(40,25,0,0.45)] md:p-12"
            />
          </Parallax>
        </div>
      </Reveal>
    </section>
  );
};

const duo = [
  {
    product: find("folhetos"),
    title: "Sua oferta na mão do cliente",
    action: "Pedir folhetos",
    background: "linear-gradient(150deg,#a3227f,#4a0d3b)",
  },
  {
    product: find("imas"),
    title: "Seu telefone na geladeira dele",
    action: "Pedir imãs",
    background: "linear-gradient(150deg,#c4202c,#5c0a12)",
  },
];

/** Dois banners lado a lado, cada um na cor do próprio impresso. */
export const DuoBanner = () => (
  <section aria-label="Folhetos e imãs de geladeira" className="container-page">
    <div className="grid gap-4 md:grid-cols-2">
      {duo.map(({ product, title, action, background }, index) => (
        <Reveal key={product.slug} delay={index * 0.12}>
          <div
            className="relative flex min-h-[520px] flex-col overflow-hidden rounded-[14px] p-6 text-white md:min-h-[600px] md:p-9"
            style={{ background }}
          >
            <h2 className="title-lg max-w-[420px]">{title}</h2>
            <p className="mt-3 text-[17px] text-white/90">
              {product.name} a partir de <strong className="font-semibold text-white">{product.price}</strong>
            </p>
            <Parallax className="relative my-4 min-h-[240px] flex-1" distance={18}>
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 90vw, 45vw"
                className="object-contain drop-shadow-[0_26px_24px_rgba(0,0,0,0.4)]"
              />
            </Parallax>
            <a
              href={quote(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn relative z-10 w-fit border-white bg-white text-[#14100a] hover:bg-[#f3ead2]"
            >
              {action}
            </a>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

/** Banner de rua: peças grandes plantadas na savana. */
export const StreetBanner = () => (
  <section aria-label="Banners e wind banners" className="pb-20 md:px-6 md:pb-28">
    <Reveal>
      <div className="relative overflow-hidden md:h-[620px] md:rounded-[14px]">
        <Image src="/images/site/savana.webp" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,10,0.72),rgba(10,10,10,0.2)_60%)] md:bg-[linear-gradient(90deg,rgba(10,10,10,0.82),rgba(10,10,10,0.35)_50%,transparent_70%)]" />
        <div className="relative z-10 px-5 pt-14 text-white md:flex md:h-full md:w-[46%] md:flex-col lg:w-[50%] md:justify-center md:py-0 md:pl-14 md:pr-0">
          <h2 className={headline}>Sua marca vista de longe</h2>
          <p className="mt-5 max-w-[420px] text-[18px] leading-relaxed">
            Banners em lona, vinil ou tecido e wind banners para loja, feira e evento. Banners a partir de{" "}
            {find("banners").price}.
          </p>
          <a href={quote("Banners")} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8 w-fit">
            Pedir banners
          </a>
        </div>
        <div className="relative mt-8 h-[400px] md:absolute md:inset-y-0 md:right-[3%] md:mt-0 md:h-auto md:w-[50%]">
          <Parallax className="absolute bottom-[4%] left-[4%] h-[86%] w-[66%] md:h-[80%]" distance={14}>
            <Image
              src="/images/site/banner.webp"
              alt="Dois banners impressos em roll-up"
              fill
              sizes="(max-width: 768px) 66vw, 34vw"
              className="object-contain object-bottom drop-shadow-[0_18px_16px_rgba(0,0,0,0.5)]"
            />
          </Parallax>
          <Parallax className="absolute bottom-[2%] right-0 h-[96%] w-[34%] md:h-[92%]" distance={34}>
            <Image
              src="/images/site/windbanner.webp"
              alt="Wind banner com base de metal"
              fill
              sizes="(max-width: 768px) 34vw, 18vw"
              className="object-contain object-bottom drop-shadow-[0_18px_16px_rgba(0,0,0,0.5)]"
            />
          </Parallax>
        </div>
      </div>
    </Reveal>
  </section>
);
