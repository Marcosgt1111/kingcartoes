import Image from "next/image";

/** Logo original (coroa + King of the Kings) ao lado do nome da gráfica. */
const Logo = ({ className = "" }: { className?: string }) => (
  <a
    href="#inicio"
    aria-label="King Cartões, King of the Kings, voltar ao início"
    className={`flex items-center gap-3 ${className}`}
  >
    <Image
      src="/images/site/king-of-the-kings.svg"
      alt=""
      width={470}
      height={530}
      priority
      className="h-14 w-auto lg:h-16"
    />
    <span className="whitespace-nowrap text-[15px] font-bold leading-[1.15] tracking-[0.08em]">
      <span className="block text-white">KING</span>
      <span className="block text-gold">CARTÕES</span>
    </span>
  </a>
);

export default Logo;
