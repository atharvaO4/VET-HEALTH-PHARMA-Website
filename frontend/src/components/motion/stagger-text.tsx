import type { CSSProperties } from "react";
import { motionConfig } from "@/config/motion";
import styles from "./motion.module.css";

type StaggerTextProps = {
  text: string;
  className?: string;
};

export function StaggerText({ text, className = "" }: StaggerTextProps) {
  if (!motionConfig.staggerText) return <span className={className}>{text}</span>;

  return (
    <span className={`${styles.stagger} ${className}`} aria-label={text}>
      {Array.from(text).map((character, index) => (
        <span
          key={`${character}-${index}`}
          aria-hidden="true"
          style={{ "--character-index": index } as CSSProperties}
        >
          {character === " " ? "\u00a0" : character}
        </span>
      ))}
    </span>
  );
}
