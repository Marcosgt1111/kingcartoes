import HangingBanner from "@/components/HangingBanner";
import Reveal from "@/components/Reveal";
import { whatsappLink } from "@/lib/data";

const invites = [
  {
    title: "Já imprimiu com a gente?",
    text: "Conte como foi o seu pedido. Com a sua autorização, o depoimento aparece aqui.",
    action: "Enviar depoimento",
    message: "Olá! Já imprimi com a King Cartões e quero enviar meu depoimento.",
  },
  {
    title: "Precisa imprimir de novo?",
    text: "Mande a arte ou uma foto do último impresso e peça um novo orçamento.",
    action: "Repetir um pedido",
    message: "Olá! Já imprimi com a King Cartões e gostaria de repetir um pedido.",
  },
];

/** Convite a clientes. Depoimentos só entram aqui quando forem reais e autorizados. */
const ClientsSection = () => (
  <section id="clientes" className="container-page py-20 md:py-28">
    <Reveal>
      <div className="grid gap-10 md:grid-cols-[5fr_7fr] md:gap-14">
        <HangingBanner />
        <div className="flex flex-col justify-between gap-10">
          <h2 className="title-lg">Quem imprime com a gente, volta</h2>
          {invites.map((invite) => (
            <div key={invite.title} className="border-t border-white/15 pt-7">
              <h3 className="title-md">{invite.title}</h3>
              <p className="mt-2 max-w-[480px] text-[17px] leading-relaxed">{invite.text}</p>
              <a
                href={whatsappLink(invite.message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dark mt-6"
              >
                {invite.action}
              </a>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  </section>
);

export default ClientsSection;
