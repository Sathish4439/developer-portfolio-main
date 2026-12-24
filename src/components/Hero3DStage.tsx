"use client";

import { ReactNode, useEffect, useRef } from "react";
import {
  m,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface Hero3DStageProps {
  children: ReactNode;
  className?: string;
}

export default function Hero3DStage({ children, className }: Hero3DStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 20, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 20, mass: 0.5 });

  const { scrollY } = useScroll();
  const rawScroll = useTransform(scrollY, [0, 620], [0, 1]);
  const smoothScroll = useSpring(rawScroll, {
    stiffness: 150,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el || shouldReduceMotion) return;

    const applyVars = () => {
      const px = smoothX.get();
      const py = smoothY.get();
      const sp = smoothScroll.get();

      const tiltX = (-py * 7).toFixed(2);
      const tiltY = (px * 9).toFixed(2);

      // Background words (Z = -40px): move opposite cursor + drift downward on scroll
      const wordX = (-px * 20).toFixed(2);
      const wordY = (-py * 12 + sp * 64).toFixed(2);
      const portRy = (16 - px * 6).toFixed(2);
      const folioRy = (-16 - px * 6).toFixed(2);

      // Foreground portrait (Z = +115px): moves with cursor + lifts upward on scroll
      const imgX = (px * 28).toFixed(2);
      const imgY = (py * 18 - sp * 52).toFixed(2);

      // Dynamic lime backlight shift
      const glowX = (px * 22).toFixed(2);
      const glowY = (py * 16).toFixed(2);

      el.style.setProperty("--tilt-x", `${tiltX}deg`);
      el.style.setProperty("--tilt-y", `${tiltY}deg`);
      el.style.setProperty("--word-x", `${wordX}px`);
      el.style.setProperty("--word-y", `${wordY}px`);
      el.style.setProperty("--port-ry", `${portRy}deg`);
      el.style.setProperty("--folio-ry", `${folioRy}deg`);
      el.style.setProperty("--img-x", `${imgX}px`);
      el.style.setProperty("--img-y", `${imgY}px`);
      el.style.setProperty("--glow-x", `${glowX}px`);
      el.style.setProperty("--glow-y", `${glowY}px`);
    };

    const unsubX = smoothX.on("change", applyVars);
    const unsubY = smoothY.on("change", applyVars);
    const unsubS = smoothScroll.on("change", applyVars);

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const normX = (e.clientX / vw) * 2 - 1;
      const normY = (e.clientY / vh) * 2 - 1;
      pointerX.set(Math.max(-1, Math.min(1, normX)));
      pointerY.set(Math.max(-1, Math.min(1, normY)));
    };

    const handlePointerLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    applyVars();

    return () => {
      unsubX();
      unsubY();
      unsubS();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [pointerX, pointerY, smoothX, smoothY, smoothScroll, shouldReduceMotion]);

  return (
    <m.div
      ref={stageRef}
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  );
}
