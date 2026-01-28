'use client';

import { useState, useEffect } from 'react';
import styles from './Footer.module.css';

export default function Footer() {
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
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.footerContent}>
                    <div className={styles.footerSection}>
                        <img src="/images/logo.jpg" alt="مصنع برج العرب" className={styles.footerLogo} />
                        <p>متخصصون في إنتاج بلاط الإنترلوك المتداخل بأعلى معايير الجودة والمتانة</p>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>روابط سريعة</h4>
                        <ul>
                            <li><a href="#about">عن المصنع</a></li>
                            <li><a href="#products">المنتجات</a></li>
                            <li><a href="#gallery">معرض الأعمال</a></li>
                            <li><a href="#contact">تواصل معنا</a></li>
                        </ul>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>تواصل معنا</h4>
                        <ul>
                            <li>📞 <a href={`tel:${settings.site_phone}`}>{settings.site_phone || '+20 123 456 7890'}</a></li>
                            <li>📧 <a href={`mailto:${settings.site_email}`}>{settings.site_email || 'info@elporg-factory.com'}</a></li>
                            <li>📍 {settings.site_address || 'القاهرة، مصر'}</li>
                        </ul>
                    </div>

                    <div className={styles.footerSection}>
                        <h4>تابعنا</h4>
                        <div className={styles.social}>
                            <a href="#" aria-label="Facebook">Facebook</a>
                            <a href="#" aria-label="Instagram">Instagram</a>
                            <a href="#" aria-label="WhatsApp">WhatsApp</a>
                        </div>
                    </div>
                </div>

                <div className={styles.footerBottom}>
                    <p>&copy; 2026 مصنع برج العرب للمنتجات الأسمنتية. جميع الحقوق محفوظة.</p>
                    <a href="/admin" className={styles.adminLink}>لوحة التحكم</a>
                </div>
            </div>
        </footer>
    );
}
