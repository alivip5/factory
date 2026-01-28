'use client';

import React, { useEffect, useState } from 'react';
import styles from './AboutSection.module.css';

interface AboutData {
    title: string;
    description: string;
    experienceYears: number;
    imagePath: string | null;
}

export default function AboutSection() {
    const [aboutData, setAboutData] = useState<AboutData>({
        title: "نصنع الجودة التي تتحمل الأجيال",
        description: "منذ انطلاقتنا، وضعنا نصب أعيننا هدفاً واحداً: أن نكون الشريك الموثوق للمقاولين والمهندسين في مصر.",
        experienceYears: 15,
        imagePath: null
    });

    useEffect(() => {
        const fetchAbout = async () => {
            try {
                const res = await fetch('/api/about', { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    setAboutData(data);
                }
            } catch (error) {
                console.error('Failed to fetch about data:', error);
            }
        };
        fetchAbout();
    }, []);

    return (
        <section id="about" className="section">
            <div className="container">
                <div className={styles.layout}>
                    <div className={`${styles.imageSide} animate-up`}>
                        <div className={styles.experienceBox}>
                            <strong>+{aboutData.experienceYears}</strong>
                            <span>سنة من التميز</span>
                        </div>
                        <div
                            className={styles.mainImgPlaceholder}
                            style={{
                                backgroundImage: aboutData.imagePath ? `url(${aboutData.imagePath})` : 'none',
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        >
                            {!aboutData.imagePath && <div className={styles.constructionPattern}></div>}
                        </div>
                    </div>

                    <div className={`${styles.contentSide} animate-up`} style={{ animationDelay: '0.2s' }}>
                        <span className={styles.preTitle}>عن مصنع البرج</span>
                        <h2 className={styles.title}>{aboutData.title.split(' ').slice(0, -2).join(' ')} <br /><span>{aboutData.title.split(' ').slice(-2).join(' ')}</span></h2>

                        <p className={styles.desc}>
                            {aboutData.description}
                        </p>

                        <ul className={styles.checklist}>
                            <li>مطابقة كاملة لـ كود البناء المصري</li>
                            <li>استخدام مواد خام أولية غير معاد تدويرها</li>
                            <li>دقة متناهية في الأبعاد والزوايا والألوان</li>
                            <li>قدرة إنتاجية تلبي أكبر المشاريع القومية</li>
                        </ul>

                        <div className={styles.statsGrid}>
                            <div className={styles.statCard}>
                                <h3>500+</h3>
                                <p>موقع إنشائي تم توريده</p>
                            </div>
                            <div className={styles.statCard}>
                                <h3>100%</h3>
                                <p>دقة في مواعيد التوريد</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
