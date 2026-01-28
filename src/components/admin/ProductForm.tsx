'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from './ProductForm.module.css';

interface ProductFormProps {
    productId?: string;
}

export default function ProductForm({ productId }: ProductFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: 0,
        category: 'إنترلوك',
        dimensions: '',
        color: '',
        imagePath: '',
        images: '[]' as string | null,
    });
    const images: string[] = formData.images ? JSON.parse(formData.images) : [];

    useEffect(() => {
        if (productId) {
            fetchProduct();
        }
    }, [productId]);

    const fetchProduct = async () => {
        try {
            const res = await fetch(`/api/products/${productId}`);
            const data = await res.json();
            setFormData(data);
        } catch (error) {
            console.error('Failed to fetch product:', error);
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const data = new FormData();
        data.append('file', file);

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: data,
            });
            const result = await res.json();
            const newImages = [...images, result.url];
            setFormData({
                ...formData,
                images: JSON.stringify(newImages),
                imagePath: newImages[0] || ''
            });
        } catch (error) {
            console.error('Upload failed:', error);
        }
    };

    const removeImage = (index: number) => {
        const newImages = images.filter((_, i) => i !== index);
        setFormData({
            ...formData,
            images: JSON.stringify(newImages),
            imagePath: newImages[0] || ''
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const method = productId ? 'PUT' : 'POST';
        const url = productId ? `/api/products/${productId}` : '/api/products';

        try {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { id, createdAt, updatedAt, ...cleanData } = formData as any;
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cleanData),
            });

            if (res.ok) {
                router.push('/admin/products');
            }
        } catch (error) {
            console.error('Form submission failed:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.grid}>
                <div className={styles.inputGroup}>
                    <label>اسم المنتج</label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>الفئة</label>
                    <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                        <option value="إنترلوك">إنترلوك</option>
                        <option value="بردورات">بردورات</option>
                        <option value="بلاط إسمنتي">بلاط إسمنتي</option>
                    </select>
                </div>

                <div className={styles.inputGroup}>
                    <label>السعر (ج.م)</label>
                    <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label>المقاسات (اختياري)</label>
                    <input
                        type="text"
                        value={formData.dimensions || ''}
                        onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                        placeholder="مثال: 20x20x6 سم"
                    />
                </div>
            </div>

            <div className={styles.inputGroup}>
                <label>الوصف</label>
                <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    rows={4}
                />
            </div>

            <div className={styles.inputGroup}>
                <label>صور المنتج (يمكنك إضافة أكثر من صورة)</label>
                <div className={styles.gallery}>
                    {images.map((img, idx) => (
                        <div key={idx} className={styles.imageItem}>
                            <img src={img} alt="Preview" className={styles.preview} />
                            <button type="button" onClick={() => removeImage(idx)} className={styles.removeBtn}>×</button>
                        </div>
                    ))}
                    <label className={styles.uploadBox}>
                        <span>+ رفع صورة</span>
                        <input type="file" onChange={handleFileChange} accept="image/*" hidden />
                    </label>
                </div>
            </div>

            <div className={styles.actions}>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'جاري الحفظ...' : productId ? 'تحديث المنتج' : 'إضافة المنتج'}
                </button>
                <button type="button" onClick={() => router.back()} className={styles.cancelBtn}>
                    إلغاء
                </button>
            </div>
        </form>
    );
}
