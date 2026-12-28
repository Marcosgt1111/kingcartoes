export const WHATSAPP_NUMBER = "5512988039200";

export const WHATSAPP_DISPLAY = "(12) 98803-9200";

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = whatsappLink(
  "Olá! Vim pelo site da King Cartões e gostaria de um orçamento."
);

export type Product = {
  slug: string;
  name: string;
  price: string;
  desc: string;
  image: string;
  /** Fundo da foto: tons tirados da imagem do leão ao entardecer. */
  backdrop: string;
  featured: boolean;
};

export const products: Product[] = [
  {
    slug: "cartao-de-visita",
    name: "Cartão de Visita",
    price: "R$ 120",
    desc: "Verniz, fosco ou soft touch",
    image: "/images/site/cartao_cliente.webp",
    backdrop: "linear-gradient(165deg,#e3c182,#a87b34)",
    featured: true,
  },
  {
    slug: "folhetos",
    name: "Folhetos",
    price: "R$ 350",
    desc: "Ideal para divulgação",
    image: "/images/site/panfleto.webp",
    backdrop: "linear-gradient(165deg,#6d7682,#2b3038)",
    featured: false,
  },
  {
    slug: "banners",
    name: "Banners",
    price: "R$ 120",
    desc: "Lona, vinil ou tecido",
    image: "/images/site/banner.webp",
    backdrop: "linear-gradient(165deg,#c06a2c,#5a2810)",
    featured: false,
  },
  {
    slug: "placas",
    name: "Placas",
    price: "R$ 50",
    desc: "Fachadas chamativas",
    image: "/images/site/placas.webp",
    backdrop: "linear-gradient(165deg,#d9b06a,#8d5f22)",
    featured: false,
  },
  {
    slug: "imas",
    name: "Imãs de Geladeira",
    price: "R$ 350",
    desc: "Brindes para clientes",
    image: "/images/site/ima.webp",
    backdrop: "linear-gradient(165deg,#59616b,#22262c)",
    featured: false,
  },
  {
    slug: "taloes",
    name: "Talões e Blocos",
    price: "R$ 280",
    desc: "Organize seu negócio",
    image: "/images/site/talao.webp",
    backdrop: "linear-gradient(165deg,#a9531f,#47200d)",
    featured: false,
  },
];

export type Step = {
  title: string;
  desc: string;
};

export const steps: Step[] = [
  {
    title: "Solicite o orçamento",
    desc: "Fale conosco pelo WhatsApp ou formulário. Sem compromisso.",
  },
  {
    title: "Aprovação da arte",
    desc: "Nossa equipe cria ou ajusta o layout do seu material.",
  },
  {
    title: "Produção e entrega",
    desc: "Imprimimos com qualidade e entregamos em até 48h.",
  },
];

export type Testimonial = {
  initials: string;
  name: string;
  role: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    initials: "AS",
    name: "Ana Silva",
    role: "Consultora de Beleza",
    quote:
      "Qualidade incrível! Os cartões ficaram perfeitos e chegaram antes do prazo.",
  },
  {
    initials: "RM",
    name: "Rafael Mendes",
    role: "Fotógrafo",
    quote:
      "Atendimento rápido e profissional. Recomendo para qualquer empresa.",
  },
];

export type PortfolioItem = {
  label: string;
  image: string;
};

export const portfolio: PortfolioItem[] = [
  { label: "Cartões de visita", image: "/images/site/cartaodevisita.webp" },
  { label: "Wind banner", image: "/images/site/windbanner.webp" },
  { label: "Banners em lona", image: "/images/site/banner.webp" },
  { label: "Panfletos", image: "/images/site/panfleto.webp" },
  { label: "Placas e fachadas", image: "/images/site/placas.webp" },
  { label: "Talões e blocos", image: "/images/site/talao.webp" },
];

export const navLinks = [
  { label: "Produtos", href: "#produtos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Monte seu pedido", href: "#pedido" },
  { label: "Contato", href: "#contato" },
];
