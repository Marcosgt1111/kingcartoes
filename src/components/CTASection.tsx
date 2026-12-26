"use client";

import Image from "next/image";
import { useForm, ValidationError } from "@formspree/react";
import Reveal from "@/components/Reveal";
import { WHATSAPP_URL } from "@/lib/data";

const CTASection = () => {
  const [state, handleSubmit] = useForm("xvgzqalp");

  return (
    <section id="contato" className="overflow-hidden pt-12 md:pt-20">
      <div className="container-page text-center">
        <Reveal className="relative z-10">
          <h2 className="title-lg">Pronto para se destacar?</h2>
          <p className="mx-auto mt-4 max-w-[480px] text-[17px] leading-relaxed">
            Deixe seu e-mail e nossa equipe entra em contato com uma proposta personalizada.
          </p>

          {state.succeeded ? (
            <p
              role="status"
              className="mx-auto mt-8 max-w-[480px] rounded-md border border-gold/50 bg-[#2b220b] px-5 py-4 text-[16px] text-white"
            >
              Recebemos seu contato! Em breve falamos com você.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mx-auto mt-8 flex w-full max-w-[480px] flex-col gap-2 sm:flex-row">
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

        <Reveal className="relative mx-auto mt-12 max-w-[1100px] md:mt-16">
          <Image src="/images/site/coroa.svg" alt="" width={940} height={488} className="-mb-[8%] h-auto w-full [-webkit-mask-image:linear-gradient(#000_25%,transparent_88%)] [mask-image:linear-gradient(#000_25%,transparent_88%)]" />
        </Reveal>
      </div>
    </section>
  );
};

export default CTASection;
