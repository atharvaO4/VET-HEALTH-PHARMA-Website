"use client";

import { useEffect, useRef } from "react";
import { motionConfig } from "@/config/motion";
import styles from "./motion.module.css";

type FloatProps = {
  children: React.ReactNode;
  className?: string;
};

export function Float({ children, className = "" }: FloatProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = parallaxRef.current;
    if (!motionConfig.parallax || !element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--parallax-offset", `${window.scrollY * 0.05}px`);
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={`${motionConfig.float ? styles.float : ""} ${className}`}>
      <div ref={parallaxRef} className={styles.parallax}>{children}</div>
    </div>
  );
}
