import HangingBanner from "@/components/HangingBanner";
import Reveal from "@/components/Reveal";
import { testimonials } from "@/lib/data";

const TestimonialsSection = () => (
  <section id="depoimentos" className="container-page py-20 md:py-28">
    <Reveal>
      <div className="grid gap-10 md:grid-cols-[5fr_7fr] md:gap-14">
        <HangingBanner />
        <div className="flex flex-col justify-between gap-10">
          <h2 className="title-lg">Quem imprime com a gente, volta</h2>
          {testimonials.map((testimonial) => (
            <figure key={testimonial.name} className="border-t border-white/15 pt-7">
              <blockquote className="text-pretty text-[clamp(20px,2.1vw,28px)] font-medium leading-snug tracking-[-0.015em] text-white">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[16px]">
                <span>
                  <strong className="font-semibold text-white">{testimonial.name}</strong>, {testimonial.role}
                </span>
                <span className="tracking-widest text-gold" role="img" aria-label="5 de 5 estrelas">
                  ★★★★★
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Reveal>
  </section>
);

export default TestimonialsSection;
