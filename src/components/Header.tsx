'use client';

import { useState, useEffect } from 'react';
import styles from './Header.module.css';

export default function Header() {
    const [settings, setSettings] = useState<any>({});

    useEffect(() => {
        fetch('/api/settings', { cache: 'no-store' })
            .then(res => res.json())
            .then(data => {
                const s: any = {};
                data.forEach((item: any) => s[item.key] = item.value);
                setSettings(s);
            });
    }, []);

    return (
        <header className={styles.header}>
            <div className="container">
                <div className={styles.headerContent}>
                    <a href="#home" className={styles.logo}>
                        <img src="/images/logo.jpg" alt="مصنع برج العرب للمنتجات الأسمنتية" className={styles.logoImg} />
                    </a>

                    <nav className={styles.nav}>
                        <a href="#home">الرئيسية</a>
                        <a href="#products">المنتجات</a>
                        <a href="#features">مميزاتنا</a>
                        <a href="#calculator">حاسبة الكميات</a>
                        <a href="#about">عن المصنع</a>
                        <a href="#contact">تواصل معنا</a>
                    </nav>

                    <div className={styles.headerActions}>
                        <a href={`tel:${settings.site_phone}`} className="btn btn-primary">
                            اتصل الآن
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
}
