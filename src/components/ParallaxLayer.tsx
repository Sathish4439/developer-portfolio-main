"use client";

import { ReactNode, useRef } from "react";
import { m, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

interface ParallaxLayerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export default function ParallaxLayer({
  children,
  offset = 32,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 140, damping: 24, mass: 0.5 });

  return (
    <m.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { y, willChange: "transform" }}
      className={className}
    >
      {children}
    </m.div>
  );
}
