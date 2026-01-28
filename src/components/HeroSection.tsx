'use client';

import React, { useEffect, useState } from 'react';
import styles from './HeroSection.module.css';

interface HeroData {
    title: string;
    subtitle: string;
    description: string;
    imagePath: string;
}

export default function HeroSection() {
    const [heroData, setHeroData] = useState<HeroData>({
        title: "الريادة في صناعة الإنترلوك والبلاط الإسمنتي",
        subtitle: "مصنع برج العرب للمنتجات الأسمنتية",
        description: "جودة عالية • أسعار تنافسية • خدمة متميزة",
        imagePath: "/images/hero-bg.png"
    });

    useEffect(() => {
        const fetchHero = async () => {
            try {
                const res = await fetch('/api/hero', { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    setHeroData(data);
                }
            } catch (error) {
                console.error('Failed to fetch hero data:', error);
            }
        };
        fetchHero();
    }, []);

    return (
        <section className={styles.hero}>
            <div
                className={styles.overlay}
                style={{
                    backgroundImage: `linear-gradient(rgba(2, 6, 23, 0.8), rgba(2, 6, 23, 0.8)), url(${heroData.imagePath || '/images/hero-bg.png'})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            />
            <div className={`container ${styles.container}`}>
                <div className={styles.content}>
                    <div className={styles.badge}>
                        {heroData.subtitle}
                    </div>
                    <h1 className={styles.title}>
                        {heroData.title}
                    </h1>
                    <p className={styles.description}>
                        {heroData.description}
                    </p>
                    <div className={styles.actions}>
                        <a href="tel:+201062002518" className="btn btn-primary">
                            اتصل للطلب الآن
                        </a>
                        <a href="https://wa.me/201062002518" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                            تواصل واتساب
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
