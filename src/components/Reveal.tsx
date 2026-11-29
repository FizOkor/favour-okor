import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect(); // stop observing: reveal only once
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);

    return () => io.disconnect(); // cleanup on unmount
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? "is-in" : ""} ${className}`}>
      {children}
    </div>
  );
}