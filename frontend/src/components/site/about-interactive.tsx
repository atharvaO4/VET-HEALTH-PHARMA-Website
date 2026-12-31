"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Target } from "lucide-react";
import { companyVisionMission, marketSegments } from "@/content/corporate";
import styles from "@/app/(site)/about/about.module.css";

/* 1. Interactive Vision / Mission Editorial Switcher with Visuals */
export function VisionMissionToggle({ paragraphs }: { paragraphs: readonly string[] }) {
  const [tab, setTab] = useState<"vision" | "mission">("vision");

  return (
    <div className={styles.profileSplit}>
      <div className={styles.profileMediaCol}>
        <div className={styles.profilePhotoMain}>
          <Image
            src={tab === "vision" ? "/assets/facility.jpg" : "/assets/lab.jpg"}
            alt={
              tab === "vision"
                ? "Pharmaceutical facility (illustrative visual)"
                : "Quality assurance laboratory (illustrative visual)"
            }
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
            className="vet-photo-crop"
          />
        </div>
      </div>

      <div className={styles.profileContentCol}>
        <span className={styles.eyebrow}>Company Profile</span>
        <h2>Shaping a responsible veterinary brand</h2>
        {paragraphs.map((p) => (
          <p key={p} className={styles.profileText}>
            {p}
          </p>
        ))}

        <div className={styles.vmInteractive}>
          <div className={styles.vmTabs} role="tablist" aria-label="Vision and Mission">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "vision"}
              className={`${styles.vmTab} ${tab === "vision" ? styles.vmTabActive : ""}`}
              onClick={() => setTab("vision")}
            >
              <Compass size={15} aria-hidden="true" />
              <span>Our Vision</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "mission"}
              className={`${styles.vmTab} ${tab === "mission" ? styles.vmTabActive : ""}`}
              onClick={() => setTab("mission")}
            >
              <Target size={15} aria-hidden="true" />
              <span>Our Mission</span>
            </button>
          </div>

          <div className={styles.vmStage} role="tabpanel" hidden={tab !== "vision"}>
            <span className={styles.vmStageLabel}>Our Vision</span>
            <p className={styles.vmQuote}>{companyVisionMission.vision}</p>
          </div>
          <div className={styles.vmStage} role="tabpanel" hidden={tab !== "mission"}>
            <span className={styles.vmStageLabel}>Our Mission</span>
            <ul style={{ margin: 0, paddingLeft: "1.15rem", display: "grid", gap: "0.45rem", fontSize: "0.95rem", lineHeight: 1.6 }}>
              {companyVisionMission.missionPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. Interactive Industries & Customers Stage */
export function IndustriesShowcase() {
  const [selected, setSelected] = useState(0);

  return (
    <div className={styles.industriesWrap}>
      <div className={styles.industryPills} role="tablist" aria-label="Industries and customers">
        {marketSegments.map((seg, idx) => {
          const isOn = idx === selected;
          return (
            <button
              key={seg.name}
              type="button"
              role="tab"
              aria-selected={isOn}
              className={`${styles.industryPill} ${isOn ? styles.industryPillActive : ""}`}
              onClick={() => setSelected(idx)}
            >
              <span>{seg.name}</span>
            </button>
          );
        })}
      </div>

      {marketSegments.map((seg, idx) => (
        <div
          key={seg.name}
          className={styles.industryStage}
          role="tabpanel"
          hidden={idx !== selected}
        >
          <div className={styles.industryPhoto}>
            <Image
              src={seg.imageSrc}
              alt={seg.imageAlt}
              fill
              sizes="(max-width: 900px) 100vw, 55vw"
              className="vet-photo-crop"
            />
          </div>
          <div className={styles.industryCopy}>
            <span className={styles.pillTag}>{seg.focus}</span>
            <h3>{seg.name}</h3>
            <p>{seg.summary}</p>
            <Link href="/markets" className={styles.inlineAction}>
              <span>Explore Our Markets</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
