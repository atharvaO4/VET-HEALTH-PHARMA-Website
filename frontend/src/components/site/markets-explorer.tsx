"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { marketSegments } from "@/content/corporate";
import styles from "@/app/(site)/markets/markets.module.css";

export function MarketsExplorer() {
  const [selected, setSelected] = useState(0);

  return (
    <div className={styles.explorer}>
      <div className={styles.segmentList} role="tablist" aria-label="Market segments">
        {marketSegments.map((segment, idx) => {
          const isOn = idx === selected;
          return (
            <button
              key={segment.name}
              type="button"
              role="tab"
              aria-selected={isOn}
              className={`${styles.segmentBtn} ${isOn ? styles.segmentBtnActive : ""}`}
              onClick={() => setSelected(idx)}
              onMouseEnter={() => setSelected(idx)}
            >
              <span className={styles.segmentNum}>0{idx + 1}</span>
              <span className={styles.segmentText}>
                <strong>{segment.name}</strong>
                <span>{segment.focus}</span>
              </span>
              <ArrowUpRight className={styles.segmentArrow} aria-hidden="true" size={16} />
            </button>
          );
        })}
      </div>

      <div>
        {marketSegments.map((segment, idx) => (
          <div
            key={segment.name}
            className={styles.stageCard}
            role="tabpanel"
            hidden={idx !== selected}
          >
            <div className={styles.stageMedia}>
              <Image
                src={segment.imageSrc}
                alt={segment.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 54vw"
                className="vet-photo-crop"
              />
            </div>
            <div className={styles.stageBody}>
              <span className={styles.pillTag}>{segment.focus}</span>
              <h3>{segment.name}</h3>
              <p>{segment.summary}</p>
              <Link href="/partnerships" className={styles.stageLink}>
                <span>Discuss Market Opportunities</span>
                <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
