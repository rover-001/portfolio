import { useCallback, useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  delay?: number;
  separator?: string;
  prefix?: string;
  suffix?: string;
  mode?: "count" | "roll";
  easing?: "linear" | "easeOut" | "spring";
  replayOnHover?: boolean;
  className?: string;
}

function formatNumber(value: number, separator: string): string {
  const rounded = Math.round(value);
  const raw = String(rounded);
  if (!separator) return raw;
  return raw.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

export default function CountUp({
  to,
  from = 0,
  duration = 1.2,
  delay = 0,
  separator = "",
  prefix = "",
  suffix = "",
  easing = "spring",
  replayOnHover = false,
  className = "",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [display, setDisplay] = useState(() => formatNumber(to, separator));
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);

  const run = useCallback(() => {
    const reduce =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);

    controlsRef.current?.stop();

    if (reduce) {
      setDisplay(formatNumber(to, separator));
      return;
    }

    setDisplay(formatNumber(from, separator));
    controlsRef.current = animate(from, to, {
      delay,
      ...(easing === "spring"
        ? { type: "spring", stiffness: 110, damping: 20, mass: 0.8 }
        : {
            duration,
            ease: easing === "easeOut" ? [0.16, 1, 0.3, 1] : "linear",
          }),
      onUpdate: (latest) => setDisplay(formatNumber(latest, separator)),
    });
  }, [delay, duration, easing, from, separator, to]);

  useEffect(() => {
    if (!isInView) return;
    run();
    return () => controlsRef.current?.stop();
  }, [isInView, run]);

  return (
    <span
      ref={ref}
      className={className}
      onMouseEnter={replayOnHover ? run : undefined}
    >
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
