"use client";

import { useRef, useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/data";

/** Campo da hero: o visitante diz o que precisa e já cai no WhatsApp com a mensagem pronta. */
const QuickQuote = () => {
  const [need, setNeed] = useState("");

  const link = useRef<HTMLAnchorElement>(null);
  const text = need.trim();
  const href = whatsappLink(
    text
      ? `Olá! Vim pelo site da King Cartões e gostaria de um orçamento para: ${text}.`
      : "Olá! Vim pelo site da King Cartões e gostaria de um orçamento."
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    link.current?.click();
  };

  return (
    <form
      onSubmit={submit}
      className="mx-auto mt-8 flex w-full max-w-[560px] flex-col gap-2 rounded-xl border border-white/15 bg-[#1b1711] p-2 sm:flex-row"
    >
      <label htmlFor="necessidade" className="sr-only">
        O que você precisa imprimir?
      </label>
      <input
        id="necessidade"
        value={need}
        onChange={(e) => setNeed(e.target.value)}
        placeholder="O que você precisa imprimir?"
        autoComplete="off"
        className="min-h-[52px] w-full min-w-0 flex-1 rounded-md bg-transparent px-4 text-[16px] text-white placeholder:text-[#9a968c]"
      />
      <a ref={link} href={href} target="_blank" rel="noopener noreferrer" className="btn-gold shrink-0">
        Pedir orçamento
      </a>
    </form>
  );
};

export default QuickQuote;
