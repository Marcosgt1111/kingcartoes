"use client";

import Image from "next/image";
import { useForm, ValidationError } from "@formspree/react";
import Reveal from "@/components/Reveal";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/data";

const CTASection = () => {
  const [state, handleSubmit] = useForm("xvgzqalp");
  // Falhas de rede ou do servidor não pertencem a um campo, então têm aviso próprio.
  const failed =
    !state.submitting && !!state.errors && state.errors.getFieldErrors("email").length === 0;

  return (
    <section id="contato" className="md:px-6">
      <div className="relative overflow-hidden md:rounded-[14px]">
        <div className="absolute inset-x-0 top-0 h-[440px] [-webkit-mask-image:linear-gradient(#000_55%,transparent)] [mask-image:linear-gradient(#000_55%,transparent)] md:h-[560px] lg:inset-0 lg:h-auto lg:[-webkit-mask-image:none] lg:[mask-image:none]">
          <Image
            src="/images/site/leao.webp"
            alt=""
            fill
            sizes="(max-width: 1024px) 1400px, 100vw"
            className="object-cover object-[80%_center] lg:object-[76%_center]"
          />
          <div className="absolute inset-0 hidden lg:block lg:bg-[linear-gradient(90deg,#0d0a07_18%,rgba(10,10,10,0.7)_46%,transparent_68%)]" />
        </div>
        <Reveal className="relative z-10 px-4 pb-14 pt-[400px] md:px-14 md:pt-[500px] lg:max-w-[620px] lg:py-20">
          <Image
            src="/images/site/king-of-the-kings.svg"
            alt="King of the Kings"
            width={470}
            height={530}
            className="mb-8 h-auto w-[130px] lg:w-[220px]"
          />
          <h2 className="title-lg">Pronto para se destacar?</h2>
          <p className="mt-4 max-w-[480px] text-[17px] leading-relaxed text-[#d6d2c8]">
            Deixe seu e-mail e nossa equipe entra em contato com uma proposta personalizada.
          </p>

          {state.succeeded ? (
            <p
              role="status"
              className="mt-8 max-w-[480px] rounded-md border border-gold/50 bg-[#2b220b] px-5 py-4 text-[16px] text-white"
            >
              Recebemos seu contato! Em breve falamos com você.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 flex w-full max-w-[480px] flex-col gap-2 sm:flex-row">
              <label htmlFor="email" className="sr-only">
                Seu e-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="seu@email.com"
                className="field min-w-0 flex-1"
              />
              <button type="submit" disabled={state.submitting} className="btn-gold shrink-0">
                {state.submitting ? "Enviando..." : "Enviar"}
              </button>
            </form>
          )}

          <ValidationError prefix="E-mail" field="email" errors={state.errors} className="mt-3 text-[15px] text-[#ff9d8a]" />
          {failed && (
            <p role="alert" className="mt-3 max-w-[480px] text-[15px] text-[#ff9d8a]">
              Não conseguimos enviar agora. Tente de novo ou fale com a gente pelo WhatsApp{" "}
              <span className="whitespace-nowrap">{WHATSAPP_DISPLAY}</span>.
            </p>
          )}

          <p className="mt-5 text-[16px]">
            Prefere falar agora?{" "}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold underline-offset-4 hover:underline"
            >
              Chame no WhatsApp
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default CTASection;
