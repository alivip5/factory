'use client';

import { useState, useEffect } from 'react';
import styles from '../products/Products.module.css';

interface Feature {
    id: number;
    title: string;
    description: string;
    icon: string;
}

export default function AdminFeaturesPage() {
    const [features, setFeatures] = useState<Feature[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingFeature, setEditingFeature] = useState<Partial<Feature> | null>(null);

    useEffect(() => {
        fetchFeatures();
    }, []);

    const fetchFeatures = async () => {
        try {
            const res = await fetch('/api/features', { cache: 'no-store' });
            const data = await res.json();
            setFeatures(data);
        } catch (error) {
            console.error('Failed to fetch features:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingFeature) return;

        const method = editingFeature.id ? 'PUT' : 'POST';
        
        try {
            const res = await fetch('/api/features', {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editingFeature)
            });

            if (res.ok) {
                setEditingFeature(null);
                fetchFeatures();
            }
        } catch (error) {
            console.error('Failed to save feature:', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('هل أنت متأكد من الحذف؟')) return;
        try {
            await fetch(`/api/features?id=${id}`, { method: 'DELETE' });
            fetchFeatures();
        } catch (error) {
            console.error('Failed to delete feature:', error);
        }
    };

    if (loading) return <div>جاري التحميل...</div>;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2>إدارة المميزات</h2>
                <button 
                    onClick={() => setEditingFeature({ title: '', description: '', icon: 'Shield' })} 
                    className={styles.addBtn}
                >
                    + إضافة ميزة جديدة
                </button>
            </div>

            {editingFeature && (
                <div style={{ 
                    background: 'var(--bg-secondary)', 
                    padding: '2rem', 
                    borderRadius: 'var(--radius-lg)',
                    marginBottom: '2rem',
                    border: '1px solid var(--color-accent)'
                }}>
                    <h3>{editingFeature.id ? 'تعديل ميزة' : 'إضافة ميزة جديدة'}</h3>
                    <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <label>العنوان</label>
                            <input 
                                type="text" 
                                value={editingFeature.title} 
                                onChange={e => setEditingFeature({...editingFeature, title: e.target.value})}
                                required
                                style={{ background: '#000', border: '1px solid #333', padding: '0.6rem', color: '#fff' }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <label>الوصف</label>
                            <textarea 
                                value={editingFeature.description} 
                                onChange={e => setEditingFeature({...editingFeature, description: e.target.value})}
                                required
                                style={{ background: '#000', border: '1px solid #333', padding: '0.6rem', color: '#fff' }}
                            />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <label>الأيقونة (اسم من Lucide)</label>
                            <input 
                                type="text" 
                                value={editingFeature.icon} 
                                onChange={e => setEditingFeature({...editingFeature, icon: e.target.value})}
                                style={{ background: '#000', border: '1px solid #333', padding: '0.6rem', color: '#fff' }}
                            />
                        </div>
                        <div className={styles.actions}>
                            <button type="submit" className="btn btn-primary">حفظ</button>
                            <button type="button" onClick={() => setEditingFeature(null)} className={styles.deleteBtn}>إلغاء</button>
                        </div>
                    </form>
                </div>
            )}

            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>العنوان</th>
                            <th>الوصف</th>
                            <th>الأيقونة</th>
                            <th>الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody>
                        {features.map(f => (
                            <tr key={f.id}>
                                <td>{f.title}</td>
                                <td>{f.description}</td>
                                <td>{f.icon}</td>
                                <td className={styles.actions}>
                                    <button onClick={() => setEditingFeature(f)} className={styles.editBtn}>تعديل</button>
                                    <button onClick={() => handleDelete(f.id)} className={styles.deleteBtn}>حذف</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
