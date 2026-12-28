"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type ParallaxProps = { children: ReactNode; distance?: number; className?: string };

/** Desloca o conteúdo na vertical conforme a rolagem. */
const Parallax = ({ children, distance = 40, className = "" }: ParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: reduced ? 0 : y }} className="absolute inset-0">
        {children}
      </motion.div>
    </div>
  );
};

export default Parallax;
