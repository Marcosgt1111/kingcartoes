/** Faixa de palavras em movimento contínuo, com as bordas esmaecidas. */
const Marquee = ({ words }: { words: string[] }) => (
  <div className="edge-fade flex overflow-hidden whitespace-nowrap py-6" aria-hidden>
    {[0, 1].map((copy) => (
      <div key={copy} className="flex shrink-0 animate-marquee">
        {[...words, ...words].map((word, index) => (
          <span
            key={index}
            className="px-8 text-[clamp(30px,4vw,52px)] font-medium tracking-[-0.03em] text-[#5b564b] md:px-12"
          >
            {word}
          </span>
        ))}
      </div>
    ))}
  </div>
);

export default Marquee;
