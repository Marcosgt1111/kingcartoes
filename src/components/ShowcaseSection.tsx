import Image from "next/image";
import BusinessCard from "@/components/BusinessCard";
import Reveal from "@/components/Reveal";

const ShowcaseSection = () => (
  <section aria-label="A sua marca no cartão e no banner" className="md:px-6">
    <Reveal>
      <div className="relative h-[620px] overflow-hidden md:h-[640px] md:rounded-[14px] lg:h-[min(78vh,780px)] lg:min-h-[600px]">
        <Image
          src="/images/site/leao.webp"
          alt="Leão rugindo ao entardecer, símbolo da King of the Kings"
          fill
          priority
          sizes="(max-width: 768px) 1100px, 100vw"
          className="object-cover object-[81%_center] md:object-[76%_center]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,10,10,0.75),transparent_45%)]" />

        <div className="absolute bottom-5 left-4 w-[78%] max-w-[420px] md:bottom-auto md:left-[5%] md:top-1/2 md:w-[46%] md:max-w-[620px] md:-translate-y-1/2">
          <div className="glass">
            <BusinessCard />
          </div>
          <div className="glass absolute -right-[17%] bottom-[-3%] w-[31%] md:-right-[13%] md:bottom-[-22%] md:w-[29%]">
            <div className="[container-type:inline-size]">
              <div className="flex aspect-[1/2] flex-col items-center justify-between rounded-[3cqw] bg-[linear-gradient(170deg,#ecd28a,#c9a84c_45%,#9c7a2b)] px-[8cqw] py-[14cqw] text-center text-[#14100a]">
                <Image src="/images/site/coroa-escura.svg" alt="" width={940} height={488} className="h-auto w-[62cqw]" />
                <p className="text-[17cqw] font-bold leading-[1.02] tracking-[-0.03em]">
                  Sua marca aqui
                </p>
                <p className="text-[8.4cqw] font-medium">suaempresa.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

export default ShowcaseSection;
