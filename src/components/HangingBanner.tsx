import Image from "next/image";
import Parallax from "@/components/Parallax";

const pieces = [
  { src: "/images/site/panfleto.webp", box: "-left-[9%] bottom-[5%] w-[52%] aspect-[1200/1060]", distance: 10 },
  { src: "/images/site/ima.webp", box: "-right-[9%] bottom-[7%] w-[52%] aspect-[1200/975]", distance: 14 },
  { src: "/images/site/cartao_cliente.webp", box: "left-[25%] bottom-[2%] w-[50%] aspect-[498/311]", distance: 20 },
];

const eyelets = ["left-[4%] top-[3%]", "right-[4%] top-[3%]", "left-[4%] bottom-[3%]", "right-[4%] bottom-[3%]"];

/** Lona impressa da King, pendurada por ilhoses, com impressos expostos à frente. */
const HangingBanner = () => (
  <div
    role="img"
    aria-label="Lona impressa com o logo King of the Kings e, à frente, folhetos, imãs e cartões de visita"
    className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[linear-gradient(175deg,#d9843c,#a9531f_48%,#5a2810_78%,#3a1809)] [container-type:inline-size] md:aspect-auto md:min-h-[640px]"
  >
    {/* luz vinda de cima e bancada */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,221,150,0.55),transparent_62%)]" />
    <div className="absolute inset-x-0 bottom-0 h-[17%] bg-[linear-gradient(#7a3a17,#3a1809)] shadow-[0_-1px_0_rgba(255,220,160,0.35)]" />

    <div className="banner-sway absolute inset-x-[15%] top-0 h-[66%]">
      <span className="absolute left-[5%] top-0 h-[10%] w-[2px] bg-[#2a1206]" />
      <span className="absolute right-[5%] top-0 h-[10%] w-[2px] bg-[#2a1206]" />
      <div className="absolute inset-x-0 bottom-0 top-[8%] flex flex-col items-center justify-center gap-[4cqw] overflow-hidden rounded-[2px] bg-[linear-gradient(160deg,#25211a,#0d0c0a_65%)] shadow-[0_5cqw_7cqw_-2cqw_rgba(35,12,0,0.75)]">
        <Image
          src="/images/site/king-of-the-kings.svg"
          alt=""
          width={470}
          height={530}
          className="h-[58%] w-auto max-w-[78%] object-contain"
        />
        <p className="text-center text-[4.6cqw] font-semibold leading-tight text-white">
          No Vale do Paraíba
          <br />
          desde 1998
        </p>
        {/* ondulação do tecido */}
        <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.1),transparent_14%,rgba(0,0,0,0.18)_32%,rgba(255,255,255,0.09)_52%,transparent_68%,rgba(0,0,0,0.22)_86%,rgba(255,255,255,0.07))]" />
        {eyelets.map((position) => (
          <span
            key={position}
            className={`absolute h-[3.2cqw] w-[3.2cqw] rounded-full border-[0.9cqw] border-[#d9b765] bg-[#5a2810] ${position}`}
          />
        ))}
      </div>
    </div>

    {pieces.map((piece) => (
      <Parallax key={piece.src} distance={piece.distance} className={`absolute ${piece.box}`}>
        <Image
          src={piece.src}
          alt=""
          fill
          sizes="(max-width: 768px) 50vw, 22vw"
          className="object-contain object-bottom drop-shadow-[0_16px_12px_rgba(20,6,0,0.6)]"
        />
      </Parallax>
    ))}
  </div>
);

export default HangingBanner;
