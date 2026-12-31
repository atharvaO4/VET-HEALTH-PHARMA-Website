"use client";

import Image from "next/image";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    FlaskConical,
    Globe,
    HeartHandshake,
    PawPrint,
    ShieldCheck,
    Stethoscope,
    Users,
} from "lucide-react";
import {
    animalCategories,
    coreValues,
    newsArticles,
} from "@/content/corporate";
import styles from "./home-sections.module.css";

const categoryIcons = [Stethoscope, PawPrint, ShieldCheck, HeartHandshake];

/* 1. Animal Healthcare Categories — 4-Column Portrait Gallery with Glassmorphic Overlay */
export function CategoriesSection() {
    return (
        <section className={styles.block} aria-labelledby="categories-title">
            <div className={styles.container}>
                <div className={styles.splitHead}>
                    <div>
                        <div className={styles.eyebrow}>
                            Animal Healthcare Categories
                        </div>
                        <h2 id="categories-title">
                            Healthcare for Every Animal
                        </h2>
                        <p className={styles.splitDesc}>
                            Medicines, vaccines, feed supplements, nutritional
                            concentrates, additives and healthcare materials for
                            cattle, buffaloes, sheep, goats, poultry and
                            companion animals.
                        </p>
                    </div>
                    <Link className={styles.btnOutline} href="/products">
                        <span>View All Products</span>
                        <ArrowRight size={15} />
                    </Link>
                </div>

                <div className={styles.galleryGrid}>
                    {animalCategories.map((category, idx) => {
                        const Icon = categoryIcons[idx] ?? ShieldCheck;
                        return (
                            <Link
                                key={category.id}
                                href={category.href}
                                className={styles.galleryCard}
                            >
                                <Image
                                    src={category.imageSrc}
                                    alt={category.imageAlt}
                                    fill
                                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw"
                                    className="vet-photo-crop"
                                />
                                <div className={styles.galleryScrim} />
                                <div className={styles.galleryTop}>
                                    <span
                                        className={styles.galleryIcon}
                                        aria-hidden="true"
                                    >
                                        <Icon size={17} />
                                    </span>
                                    <span
                                        className={styles.galleryArrow}
                                        aria-hidden="true"
                                    >
                                        <ArrowUpRight size={16} />
                                    </span>
                                </div>
                                <div className={styles.galleryBottom}>
                                    <span className={styles.galleryTag}>
                                        {category.tag}
                                    </span>
                                    <h3>{category.name}</h3>
                                    <p>{category.summary}</p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

/* 2. Who We Are — Architectural Split with Floating Dark-Green Accent Card */
export function CommitmentSection() {
    const pillars = [
        {
            icon: FlaskConical,
            title: "Quality Focus",
            sub: "Responsible Practices",
        },
        {
            icon: ShieldCheck,
            title: "Animal Care",
            sub: "Multiple Care Segments",
        },
        {
            icon: Users,
            title: "Partner Approach",
            sub: "Professional Relationships",
        },
        { icon: Globe, title: "Animal Well-being", sub: "At the Centre" },
    ];

    return (
        <section className={styles.blockSoft} aria-labelledby="commit-title">
            <div className={styles.container}>
                <div className={styles.commitInner}>
                    <div className={styles.commitMediaWrap}>
                        <div className={styles.commitImg}>
                            <Image
                                src="/assets/facility.jpg"
                                alt="Illustrative pharmaceutical manufacturing facility"
                                fill
                                sizes="(max-width: 960px) 100vw, 48vw"
                                className="vet-photo-crop"
                            />
                        </div>
                        <div className={styles.commitFloatCard}>
                            <span className={styles.floatLabel}>
                                Our Commitment
                            </span>
                            <strong>
                                Transparent documentation &amp; responsible
                                veterinary care.
                            </strong>
                        </div>
                    </div>

                    <div className={styles.commitTxt}>
                        <div className={styles.eyebrow}>Who We Are</div>
                        <h2 id="commit-title">
                            A Commitment to Better Animal Health
                        </h2>
                        <p>
                            VETHEALTH PHARMA is an emerging veterinary
                            pharmaceutical company focused on the evolving
                            healthcare needs of animals — building meaningful
                            relationships with veterinarians, distributors,
                            farmers, and animal owners.
                        </p>

                        <div className={styles.commitPillars}>
                            {pillars.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={item.title}
                                        className={styles.commitPillar}
                                    >
                                        <span
                                            className={styles.sico}
                                            aria-hidden="true"
                                        >
                                            <Icon size={18} />
                                        </span>
                                        <div>
                                            <strong>{item.title}</strong>
                                            <span>{item.sub}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div>
                            <Link className={styles.btnPrimary} href="/about">
                                <span>Discover Our Story</span>
                                <ArrowRight size={15} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* 4. Why VetHealth Pharma — Compact Visual Split + 3x2 Value Strip */
// export function WhyVetHealthSection() {
//   return (
//     <section className={styles.block} aria-labelledby="values-title">
//       <div className={styles.container}>
//         <div className={styles.whyCompact}>
//           <div className={styles.whyVisual}>
//             <Image
//               src="/assets/research.jpg"
//               alt="Veterinary research and quality focus (illustrative visual)"
//               fill
//               sizes="(max-width: 960px) 100vw, 40vw"
//               className="vet-photo-crop"
//             />
//             <div className={styles.whyScrim} />
//             <div className={styles.whyVisualBody}>
//               <div className={styles.eyebrowLight}>Why VetHealth Pharma</div>
//               <h2 id="values-title">Core Values That Guide Every Decision</h2>
//               <p>
//                 Clear standards across product documentation, stakeholder communication, and long-term veterinary partnerships.
//               </p>
//               <Link href="/about" className={styles.btnLightSm}>
//                 <span>About Our Values</span>
//                 <ArrowUpRight size={14} />
//               </Link>
//             </div>
//           </div>

//           <div className={styles.valuesCompactGrid}>
//             {coreValues.map((val, idx) => (
//               <div key={val.title} className={styles.valueCompactCard}>
//                 <div className={styles.valueTop}>
//                   <span className={styles.valueNum}>0{idx + 1}</span>
//                   <span className={styles.valueLine} aria-hidden="true" />
//                 </div>
//                 <h3>{val.title}</h3>
//                 <p>{val.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );l̥
// }

/* 6. News & Insights — Magazine Layout (1 Large Featured + 2 Stacked) */
export function NewsPreviewSection() {
    const [lead, ...others] = newsArticles;

    return (
        <section className={styles.block} aria-labelledby="news-title">
            <div className={styles.container}>
                <div className={styles.splitHead}>
                    <div>
                        <div className={styles.eyebrow}>
                            News &amp; Insights
                        </div>
                        <h2 id="news-title">Stay Updated With the Latest</h2>
                    </div>
                    <Link className={styles.btnOutline} href="/news">
                        <span>View All Articles</span>
                        <ArrowRight size={15} />
                    </Link>
                </div>

                <div className={styles.magazineGrid}>
                    <Link
                        href={`/news/${lead.slug}`}
                        className={styles.magLead}
                    >
                        <div className={styles.magLeadImg}>
                            <Image
                                src={lead.imageSrc}
                                alt={lead.imageAlt}
                                fill
                                sizes="(max-width: 960px) 100vw, 52vw"
                                className="vet-photo-crop"
                            />
                        </div>
                        <div className={styles.magLeadBody}>
                            <span className={styles.cardTag}>
                                {lead.category}
                            </span>
                            <h3>{lead.title}</h3>
                            <p>{lead.excerpt}</p>
                            <span className={styles.linkText}>
                                Read Featured Article →
                            </span>
                        </div>
                    </Link>

                    <div className={styles.magStack}>
                        {others.map((article) => (
                            <Link
                                key={article.slug}
                                href={`/news/${article.slug}`}
                                className={styles.magRow}
                            >
                                <div className={styles.magRowImg}>
                                    <Image
                                        src={article.imageSrc}
                                        alt={article.imageAlt}
                                        fill
                                        sizes="200px"
                                        className="vet-photo-crop"
                                    />
                                </div>
                                <div className={styles.magRowBody}>
                                    <span className={styles.cardTag}>
                                        {article.category}
                                    </span>
                                    <h3>{article.title}</h3>
                                    <p>{article.excerpt}</p>
                                    <span className={styles.linkText}>
                                        Read More →
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
