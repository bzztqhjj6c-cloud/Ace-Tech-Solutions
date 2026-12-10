"use client";

import { useEffect, useRef, useState } from "react";

export function ScrollReveal({
  children,
  className = "",
  vertraging,
}: {
  children: React.ReactNode;
  className?: string;
  // Vertraging in ms. Zonder deze prop bepaalt de volgorde tussen broers en zussen
  // de vertraging (zie globals.css).
  vertraging?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={vertraging === undefined ? undefined : { animationDelay: `${vertraging}ms` }}
    >
      {children}
    </div>
  );
}
