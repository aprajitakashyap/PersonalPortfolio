"use client";

import { useEffect, useRef, useState } from "react";
import { m as motion, useSpring } from "framer-motion";

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    // Only render the custom cursor for precise pointers. Touch devices and
    // reduced-motion users keep the native cursor and skip the extra work.
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );
    if (!media.matches) return;

    setMounted(true);
    document.documentElement.classList.add("has-custom-cursor");

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  const springConfig = { stiffness: 500, damping: 40, mass: 0.4 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const fastSpring = { stiffness: 1200, damping: 50, mass: 0.2 };
  const dotX = useSpring(0, fastSpring);
  const dotY = useSpring(0, fastSpring);

  useEffect(() => {
    if (!mounted) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setIsHovering(
        Boolean(
          target.closest("a") ||
            target.closest("button") ||
            target.closest("[role='button']") ||
            target.closest("input") ||
            target.closest("textarea") ||
            target.closest("select") ||
            target.closest("[data-cursor-hover]")
        )
      );
    };

    const handleOut = () => {
      setIsHovering(false);
    };

    const handleLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    window.addEventListener("mouseout", handleOut, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", handleOver);
      window.removeEventListener("mouseout", handleOut);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [x, y, dotX, dotY, mounted]);

  if (!mounted) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full border border-accent-primary/60"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovering ? 40 : 26,
          height: isHovering ? 40 : 26,
          opacity: isVisible ? 1 : 0,
          backgroundColor: isHovering
            ? "rgba(166, 61, 24, 0.07)"
            : "transparent",
          transition:
            "width 0.22s ease, height 0.22s ease, background-color 0.2s ease, opacity 0.3s ease",
        }}
      />
      {/* Inner dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-accent-primary"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovering ? 5 : 4,
          height: isHovering ? 5 : 4,
          opacity: isVisible ? 1 : 0,
          transition:
            "width 0.2s ease, height 0.2s ease, opacity 0.3s ease",
        }}
      />
    </>
  );
}
