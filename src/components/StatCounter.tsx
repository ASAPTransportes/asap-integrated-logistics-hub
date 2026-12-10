import { getLanguage, t } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number;
  label: string;
  suffix?: string;
  duration?: number;
}

const formatNumber = (n: number) => n.toLocaleString(getLanguage());

const StatCounter = ({ value, label, suffix = "", duration = 1400 }: StatCounterProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const node = ref.current;
    if (!node || started.current) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || started.current) return;
      started.current = true;
      observer.disconnect();
      const start = performance.now();
      setDisplay(0);
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value, duration]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-3xl font-bold text-accent md:text-5xl">{t(formatNumber(display))}{t(suffix)}</p>
      <p className="mt-2 text-xs leading-snug text-primary-foreground/80 md:text-sm">{t(label)}</p>
    </div>
  );
};

export default StatCounter;
