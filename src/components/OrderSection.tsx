"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { products, whatsappLink } from "@/lib/data";

const artOptions = ["Já tenho a arte", "Preciso ajustar a arte", "Preciso criar a arte"];

type ChipsProps = {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

const Chips = ({ legend, name, options, value, onChange }: ChipsProps) => (
  <fieldset>
    <legend className="mb-3 text-[16px] font-semibold text-white">{legend}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <label
          key={option}
          className={`chip has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#ecd792] ${
            option === value ? "chip-on" : ""
          }`}
        >
          <input
            type="radio"
            name={name}
            value={option}
            checked={option === value}
            onChange={() => onChange(option)}
            className="sr-only"
          />
          {option}
        </label>
      ))}
    </div>
  </fieldset>
);

/** Monta a mensagem do pedido e envia pelo WhatsApp, sem backend. */
const OrderSection = () => {
  const [product, setProduct] = useState(products[0].name);
  const [art, setArt] = useState(artOptions[0]);
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");

  const details = [
    `Produto: ${product}`,
    quantity.trim() && `Quantidade: ${quantity.trim()}`,
    `Arte: ${art}`,
    notes.trim() && `Detalhes: ${notes.trim()}`,
  ].filter(Boolean);
  const message = `Olá! Vim pelo site da King Cartões e gostaria de um orçamento.\n\n${details.join("\n")}`;

  return (
    <section id="pedido" className="container-page py-20 md:py-28">
      <Reveal>
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="title-lg">Monte seu pedido</h2>
          <p className="mt-4 text-[17px] leading-relaxed">
            Marque o que precisa e envie a mensagem pronta pelo WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid overflow-hidden rounded-[14px] border border-white/10 lg:grid-cols-[7fr_5fr]">
          <div className="space-y-8 bg-[#121110] p-5 md:p-9">
            <Chips
              legend="Produto"
              name="produto"
              options={products.map((p) => p.name)}
              value={product}
              onChange={setProduct}
            />
            <Chips legend="Arte" name="arte" options={artOptions} value={art} onChange={setArt} />
            <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
              <div>
                <label htmlFor="quantidade" className="mb-3 block text-[16px] font-semibold text-white">
                  Quantidade
                </label>
                <input
                  id="quantidade"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  inputMode="numeric"
                  placeholder="Ex.: 1000"
                  autoComplete="off"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="detalhes" className="mb-3 block text-[16px] font-semibold text-white">
                  Detalhes
                </label>
                <input
                  id="detalhes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tamanho, acabamento, cidade"
                  autoComplete="off"
                  className="field"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 bg-[linear-gradient(160deg,#d8b95c,#a9843a)] p-5 text-[#14100a] md:p-9">
            <div>
              <p className="text-[16px] font-semibold">Sua mensagem</p>
              <p
                aria-live="polite"
                className="mt-4 whitespace-pre-line break-words rounded-xl rounded-br-sm bg-[#14100a] p-5 text-[16px] leading-relaxed text-white"
              >
                {message}
              </p>
            </div>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border-[#14100a] bg-[#14100a] text-white hover:border-white"
            >
              Enviar pelo WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default OrderSection;
