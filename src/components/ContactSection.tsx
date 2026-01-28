'use client';

import { useState, useEffect } from 'react';
import styles from './ContactSection.module.css';

export default function ContactSection() {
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
        <section id="contact" className={styles.section}>
            <div className="container">
                <div className={styles.box}>
                    <div className={`${styles.infoSide} animate-up`}>
                        <span className={styles.badge}>تواصل مباشر</span>
                        <h2 className={styles.title}>دعنا نساهم في <br /><span>نجاح مشروعك</span></h2>
                        <p className={styles.desc}>
                            فريقنا جاهز للرد على استفساراتك الفنية، تقديم عروض الأسعار، وتنسيق مواعيد التوريد لكافة المواقع.
                        </p>

                        <div className={styles.contactList}>
                            <div className={styles.contactItem}>
                                <div className={styles.icon}>📞</div>
                                <div className={styles.text}>
                                    <label>مبيعات المصنع</label>
                                    <a href={`tel:${settings.site_phone}`}>{settings.site_phone || '+20 123 456 7890'}</a>
                                </div>
                            </div>

                            <div className={styles.contactItem}>
                                <div className={styles.icon}>💬</div>
                                <div className={styles.text}>
                                    <label>واتساب الدعم الفني</label>
                                    <a href={`https://wa.me/${settings.site_whatsapp}`}>ابدأ المحادثة الآن</a>
                                </div>
                            </div>

                            <div className={styles.contactItem}>
                                <div className={styles.icon}>📍</div>
                                <div className={styles.text}>
                                    <label>موقع المصنع والإدارة</label>
                                    <p>{settings.site_address || 'القاهرة، مصر'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.formSide} animate-up`} style={{ animationDelay: '0.2s' }}>
                        <div className={styles.formCard}>
                            <h3>اطلب عرض سعر الآن</h3>
                            <form>
                                <div className={styles.row}>
                                    <div className={styles.inputGroup}>
                                        <input type="text" placeholder="الاسم الكامل" required />
                                    </div>
                                    <div className={styles.inputGroup}>
                                        <input type="tel" placeholder="رقم الهاتف" required />
                                    </div>
                                </div>

                                <div className={styles.inputGroup}>
                                    <select required>
                                        <option value="">نوع المنتج المهتم به</option>
                                        <option value="interlock">إنترلوك (أشكال وألوان)</option>
                                        <option value="borders">بردورات (رصيف)</option>
                                        <option value="other">منتجات أخرى</option>
                                    </select>
                                </div>

                                <div className={styles.inputGroup}>
                                    <textarea placeholder="تفاصيل المشروع أو الكمية المطلوبة..." rows={4}></textarea>
                                </div>

                                <button type="submit" className={`${styles.submitBtn} btn btn-primary`}>
                                    إرسال الطلب للمبيعات
                                    <span className={styles.arrow}>←</span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
