"use client";

import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { cn } from "./utils.ts";

interface GradualSpacingTextProps {
  text?: string;
  className?: string;
  charClassName?: string;
}

/**
 * Reveals characters sequentially with subtle horizontal slide.
 * Groups letters by word so narrow mobile screens never wrap mid-word.
 */
export function GradualSpacingText({
  text = "",
  className,
  charClassName,
}: GradualSpacingTextProps) {
  const gradual = {
    hidden: { opacity: 0, x: -16 },
    visible: { opacity: 1, x: 0 },
  };

  const words = text.split(" ");
  let charIndex = 0;

  return (
    <div
      className={cn("flex flex-wrap justify-center items-center gap-x-[0.28em]", className)}
      aria-label={text}
    >
      <AnimatePresence>
        {words.map((word, wordIdx) => (
          <span
            key={`${wordIdx}-${word}`}
            aria-hidden="true"
            className="inline-flex whitespace-nowrap"
          >
            {Array.from(word).map((char, i) => {
              const delay = charIndex * 0.028;
              charIndex += 1;
              return (
                <motion.span
                  key={i}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={gradual}
                  transition={{ duration: 0.42, delay }}
                  className={cn(
                    "inline-block font-bold tracking-[-0.02em] drop-shadow-sm",
                    charClassName
                  )}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        ))}
      </AnimatePresence>
    </div>
  );
}
