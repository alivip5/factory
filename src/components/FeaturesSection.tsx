'use client';

import React, { useEffect, useState } from 'react';
import styles from './FeaturesSection.module.css';

interface Feature {
    id: number;
    icon: string;
    title: string;
    description: string;
}

export default function FeaturesSection() {
    const [features, setFeatures] = useState<Feature[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatures = async () => {
            try {
                const res = await fetch('/api/features', { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    setFeatures(data);
                }
            } catch (error) {
                console.error('Failed to fetch features:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchFeatures();
    }, []);

    const defaultFeatures = [
        { icon: '🛡️', title: 'متانة تتحدى الزمن', description: 'بلاطات خرسانية بذكاء هندسي تتحمل أوزان الشاحنات الثقيلة دون تشقق.' },
        { icon: '🎨', title: 'ثبات لوني فائق', description: 'نستخدم أكاسيد ألوان ألمانية تضمن بقاء المظهر جذاباً لسنوات تحت الشمس.' },
        { icon: '📐', title: 'أبعاد هندسية دقيقة', description: 'قوالب حديثة تضمن سلاسة التركيب وتوفر في كمية الرق والرمال المستخدمة.' },
        { icon: '💧', title: 'مقاومة للامتصاص', description: 'كثافة خرسانية عالية تمنع تغلغل المياه وتحمي الأرضية من هبوط التربة.' },
        { icon: '🏗️', title: 'توريد للمشاريع الكبرى', description: 'أسطول نقل متخصص وقدرة إنتاجية تلبي احتياجات المدن الجديدة.' },
        { icon: '🤝', title: 'تعامل المصنع المباشر', description: 'احصل على أفضل سعر في السوق المصري بدون عمولات التجار أو الوسطاء.' }
    ];

    const displayFeatures = features.length > 0 ? features : defaultFeatures;

    return (
        <section id="features" className={styles.section}>
            <div className="container">
                <div className="section-title-wrapper animate-up">
                    <span className={styles.label}>لماذا يختاروننا؟</span>
                    <h2 className="section-title">معايير التصنيع في البرج</h2>
                    <p className={styles.subtitle}>نجمع بين العلم الحديث والخبرة العملية لنقدم لك منتجاً تفتخر به في مشروعك.</p>
                </div>

                <div className={styles.grid}>
                    {displayFeatures.map((f, i) => (
                        <div
                            key={i}
                            className={`${styles.card} animate-up`}
                            style={{ animationDelay: `${0.1 * (i + 1)}s` }}
                        >
                            <div className={styles.iconWrapper}>
                                <span className={styles.icon}>{f.icon}</span>
                            </div>
                            <h3 className={styles.cardTitle}>{f.title}</h3>
                            <p className={styles.cardDesc}>{f.description}</p>
                            <div className={styles.cardHover}></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
