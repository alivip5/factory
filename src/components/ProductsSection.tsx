'use client';

import { useState, useEffect } from 'react';
import styles from './ProductsSection.module.css';

interface Product {
    id: number;
    name: string;
    category: string;
    imagePath: string | null;
    images: string | null; // JSON array string
    description: string;
    price: number;
}

function ProductCard({ p, i }: { p: Product; i: number }) {
    const images = p.images ? JSON.parse(p.images) : p.imagePath ? [p.imagePath] : ['/images/product-placeholder.png'];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [touchStart, setTouchStart] = useState(0);

    const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
    const prevImage = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

    const handleWheel = (e: React.WheelEvent) => {
        if (images.length <= 1) return;
        if (e.deltaY > 0) nextImage();
        else prevImage();
    };

    const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX);
    const handleTouchEnd = (e: React.TouchEvent) => {
        if (images.length <= 1) return;
        const touchEnd = e.changedTouches[0].clientX;
        if (touchStart - touchEnd > 50) nextImage();
        if (touchStart - touchEnd < -50) prevImage();
    };

    return (
        <div
            className={`${styles.productCard} animate-up`}
            style={{ animationDelay: `${0.1 * (i + 1)}s` }}
        >
            <div
                className={styles.imageWrapper}
                onWheel={handleWheel}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    className={styles.imageContainer}
                    style={{ transform: `translateX(${currentIndex * 100}%)` }} // LTR adjustment
                >
                    {images.map((img: string, idx: number) => (
                        <div key={idx} className={styles.imageSlide}>
                            <img src={img} alt={p.name} loading="lazy" />
                        </div>
                    ))}
                </div>

                {images.length > 1 && (
                    <div className={styles.carouselDots}>
                        {images.map((_: any, idx: number) => (
                            <button
                                key={idx}
                                className={`${styles.dot} ${currentIndex === idx ? styles.dotActive : ''}`}
                                onClick={() => setCurrentIndex(idx)}
                            />
                        ))}
                    </div>
                )}

                <div className={styles.categoryBadge}>{p.category}</div>
            </div>
            <div className={styles.productInfo}>
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.specs}>{p.description}</p>
                <div className={styles.footer}>
                    <span className={styles.price}>{p.price} ج.م</span>
                    <a href="#contact" className={styles.orderLink}>اطلب الآن ←</a>
                </div>
            </div>
        </div>
    );
}

export default function ProductsSection() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('/api/products', { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    setProducts(data);
                }
            } catch (error) {
                console.error('Failed to fetch products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <section id="products" className="section">
            <div className="container">
                <div className="section-title-wrapper animate-up">
                    <span className={styles.label}>كتالوج المنتجات</span>
                    <h2 className="section-title">تشكيلة <span>الإنترلوك</span> المميزة</h2>
                    <p className={styles.subtitle}>
                        نوفر جميع أشكال الإنترلوك بسماكات تبدأ من 4 سم وحتى 10 سم لتناسب الممرات والأرصفة والطرق الثقيلة.
                    </p>
                </div>

                <div className={styles.grid}>
                    {loading ? (
                        <div className={styles.emptyState}>جاري تحميل المنتجات...</div>
                    ) : products.length === 0 ? (
                        <div className={styles.emptyState}>لا توجد منتجات متاحة حالياً.</div>
                    ) : (
                        products.map((p, i) => (
                            <ProductCard key={p.id} p={p} i={i} />
                        ))
                    )}
                </div>

                <div className={`${styles.viewAll} animate-up`}>
                    <p>نصنع أيضاً البردورات (العجالة) بجميع المقاسات</p>
                    <a href="#contact" className="btn btn-outline">تواصل لطلب مواصفات خاصة</a>
                </div>
            </div>
        </section>
    );
}
