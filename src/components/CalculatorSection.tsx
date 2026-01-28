'use client';

import { useState } from 'react';
import styles from './CalculatorSection.module.css';

export default function CalculatorSection() {
    const [length, setLength] = useState<number>(0);
    const [width, setWidth] = useState<number>(0);
    const [productType, setProductType] = useState<string>('standard');
    const [result, setResult] = useState<any>(null);

    const productSpecs: { [key: string]: { name: string; piecesPerSqm: number; pricePerSqm: number } } = {
        standard: { name: 'إنترلوك مستطيل', piecesPerSqm: 50, pricePerSqm: 200 },
        doubleT: { name: 'إنترلوك حرف I', piecesPerSqm: 38, pricePerSqm: 200 },
        hexagon: { name: 'إنترلوك سداسي', piecesPerSqm: 25, pricePerSqm: 200 },
    };

    const calculate = () => {
        if (length <= 0 || width <= 0) {
            alert('يرجى إدخال الطول والعرض بشكل صحيح');
            return;
        }

        const area = length * width;
        const spec = productSpecs[productType];
        const pieces = Math.ceil(area * spec.piecesPerSqm * 1.05); // 5% extra for cutting
        const totalPrice = area * spec.pricePerSqm;

        setResult({
            area: area.toFixed(2),
            pieces,
            productName: spec.name,
            totalPrice: totalPrice.toFixed(0),
            extra: '5% إضافية للقص والهدر'
        });
    };

    return (
        <section id="calculator" className={styles.section}>
            <div className="container">
                <div className="section-title-wrapper animate-up">
                    <span className={styles.label}>أداة مجانية</span>
                    <h2 className="section-title">حاسبة <span>الكميات</span></h2>
                    <p className={styles.subtitle}>
                        احسب الكمية التي تحتاجها لمشروعك بدقة وسهولة
                    </p>
                </div>

                <div className={styles.calculatorBox}>
                    <div className={styles.inputsSection}>
                        <h3>أدخل أبعاد المساحة</h3>

                        <div className={styles.inputGroup}>
                            <label>الطول (متر)</label>
                            <input
                                type="number"
                                min="0"
                                step="0.1"
                                value={length || ''}
                                onChange={(e) => setLength(parseFloat(e.target.value) || 0)}
                                placeholder="مثال: 10"
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>العرض (متر)</label>
                            <input
                                type="number"
                                min="0"
                                step="0.1"
                                value={width || ''}
                                onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                                placeholder="مثال: 5"
                            />
                        </div>

                        <div className={styles.inputGroup}>
                            <label>نوع الإنترلوك</label>
                            <select value={productType} onChange={(e) => setProductType(e.target.value)}>
                                <option value="standard">إنترلوك مستطيل (20x10 سم)</option>
                                <option value="doubleT">إنترلوك حرف I (20x16 سم)</option>
                                <option value="hexagon">إنترلوك سداسي (20x20 سم)</option>
                            </select>
                        </div>

                        <button onClick={calculate} className={styles.calcBtn}>
                            احسب الكمية
                            <span>🧮</span>
                        </button>
                    </div>

                    <div className={styles.resultsSection}>
                        {result ? (
                            <div className={styles.resultCard}>
                                <div className={styles.resultHeader}>
                                    <span className={styles.checkIcon}>✅</span>
                                    <h4>نتيجة الحساب</h4>
                                </div>

                                <div className={styles.resultGrid}>
                                    <div className={styles.resultItem}>
                                        <span className={styles.resultLabel}>المساحة الإجمالية</span>
                                        <span className={styles.resultValue}>{result.area} م²</span>
                                    </div>
                                    <div className={styles.resultItem}>
                                        <span className={styles.resultLabel}>نوع المنتج</span>
                                        <span className={styles.resultValue}>{result.productName}</span>
                                    </div>
                                    <div className={styles.resultItem}>
                                        <span className={styles.resultLabel}>عدد القطع المطلوبة</span>
                                        <span className={styles.resultValue}>{result.pieces.toLocaleString()} قطعة</span>
                                    </div>
                                    <div className={styles.resultItem}>
                                        <span className={styles.resultLabel}>التكلفة التقديرية</span>
                                        <span className={styles.resultValue}>{parseInt(result.totalPrice).toLocaleString()} ج.م</span>
                                    </div>
                                </div>

                                <p className={styles.note}>
                                    <span>💡</span>
                                    {result.extra} - الأسعار تقديرية وقد تختلف حسب الكمية والموقع
                                </p>

                                <a href="#contact" className={styles.orderBtn}>
                                    اطلب عرض سعر مخصص
                                    <span>←</span>
                                </a>
                            </div>
                        ) : (
                            <div className={styles.placeholder}>
                                <div className={styles.placeholderIcon}>📐</div>
                                <h4>أدخل الأبعاد للحصول على النتيجة</h4>
                                <p>سنحسب لك الكمية المطلوبة بدقة مع نسبة إضافية للهدر</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
