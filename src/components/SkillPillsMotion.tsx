"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";

export interface SkillItem {
  name: string;
  icon?: string;
}

interface SkillPillsMotionProps {
  items: SkillItem[];
  listClassName?: string;
  pillClassName?: string;
  iconClassName?: string;
}

export default function SkillPillsMotion({
  items,
  listClassName,
  pillClassName,
  iconClassName,
}: SkillPillsMotionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [inView, setInView] = useState(false);

  return (
    <m.ul
      className={listClassName}
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      onViewportEnter={() => setInView(true)}
    >
      {items.map((item, idx) => (
        <m.li
          key={item.name}
          className={pillClassName}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.88 }}
          animate={
            shouldReduceMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : inView
                ? {
                    opacity: 1,
                    y: [0, -10, 0],
                    scale: [1, 1.05, 1],
                  }
                : { opacity: 0, y: 20, scale: 0.88 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.2 }
              : inView
                ? {
                    opacity: { duration: 0.35, delay: idx * 0.04 },
                    y: {
                      duration: 0.48,
                      delay: 0.35 + idx * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                      repeat: Infinity,
                      repeatDelay: 4.0,
                    },
                    scale: {
                      duration: 0.48,
                      delay: 0.35 + idx * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                      repeat: Infinity,
                      repeatDelay: 4.0,
                    },
                  }
                : { duration: 0.2 }
          }
          whileHover={
            shouldReduceMotion
              ? undefined
              : {
                  y: -8,
                  scale: 1.08,
                  transition: { type: "spring", stiffness: 520, damping: 14 },
                }
          }
          whileTap={
            shouldReduceMotion
              ? undefined
              : {
                  y: -2,
                  scale: 0.96,
                  transition: { type: "spring", stiffness: 600, damping: 18 },
                }
          }
          style={{ willChange: "transform" }}
        >
          {item.icon && <i className={`${item.icon} ${iconClassName ?? ""}`} />}
          <span>{item.name}</span>
        </m.li>
      ))}
    </m.ul>
  );
}
