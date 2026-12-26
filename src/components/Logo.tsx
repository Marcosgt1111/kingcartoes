import Image from "next/image";
import Link from "next/link";

const Logo = ({ className = "" }: { className?: string }) => (
  <Link
    href="/"
    aria-label="King Cartões, página inicial"
    className={`flex items-center gap-3 ${className}`}
  >
    <Image
      src="/images/site/coroa.svg"
      alt=""
      width={40}
      height={21}
      priority
      className="h-auto w-9"
    />
    <span className="whitespace-nowrap text-[15px] font-bold leading-none tracking-[0.1em]">
      <span className="text-white">KING</span>{" "}
      <span className="text-gold">CARTÕES</span>
    </span>
  </Link>
);

export default Logo;
