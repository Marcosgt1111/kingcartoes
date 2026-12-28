import Image from "next/image";

/** Cartão de visita demonstrativo. As medidas usam cqw para o cartão escalar como um impresso. */
const BusinessCard = () => (
  <div className="[container-type:inline-size]">
    <div className="relative flex aspect-[9/5] w-full flex-col justify-between overflow-hidden rounded-[1.6cqw] bg-[linear-gradient(140deg,#26221a,#0d0c0a_60%)] p-[6.5cqw] text-left">
      <Image
        src="/images/site/coroa.svg"
        alt=""
        width={940}
        height={488}
        className="pointer-events-none absolute -right-[16cqw] top-[6cqw] h-auto w-[70cqw] opacity-[0.13]"
      />
      <div className="flex items-center gap-[2.4cqw]">
        <Image src="/images/site/coroa.svg" alt="" width={940} height={488} className="h-auto w-[11cqw]" />
        <span className="text-[3.6cqw] font-medium text-[#d9d4c6]">Sua Empresa Ltda.</span>
      </div>
      <div>
        <p className="text-[7.4cqw] font-semibold leading-none tracking-[-0.02em] text-white">
          Nome do Cliente
        </p>
        <p className="mt-[1.8cqw] text-[3.6cqw] leading-none text-gold">Diretor Comercial</p>
      </div>
      <p className="text-[3.2cqw] leading-[1.55] text-[#b8b4aa]">
        contato@suaempresa.com
        <br />
        www.suaempresa.com
      </p>
    </div>
  </div>
);

export default BusinessCard;
