import { motionConfig } from "@/config/motion";
import styles from "./motion.module.css";

export function NoiseOverlay() {
  if (!motionConfig.noise) return null;

  return (
    <svg className={styles.noise} aria-hidden="true" focusable="false">
      <filter id="vhp-noise-filter">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#vhp-noise-filter)" />
    </svg>
  );
}
