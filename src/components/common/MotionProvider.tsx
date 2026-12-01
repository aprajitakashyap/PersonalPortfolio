"use client";

import { LazyMotion, domAnimation } from "framer-motion";
import type { PropsWithChildren } from "react";

/**
 * Loads only the DOM animation bundle instead of the full Framer Motion
 * runtime. Combined with the `m` component this keeps the client bundle small.
 */
export function MotionProvider({ children }: PropsWithChildren) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
