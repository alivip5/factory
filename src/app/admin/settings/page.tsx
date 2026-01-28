'use client';

import { useState, useEffect } from 'react';
import styles from '../AdminHome.module.css';

interface Config {
    key: string;
    value: string;
    label: string;
}

export default function AdminSettingsPage() {
    const [configs, setConfigs] = useState<Config[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await fetch('/api/settings', { cache: 'no-store' });
            const data = await res.json();
            setConfigs(data);
        } catch (error) {
            console.error('Failed to fetch settings:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const res = await fetch('/api/settings', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(configs),
            });

            if (res.ok) {
                alert('تم حفظ الإعدادات بنجاح');
            }
        } catch (error) {
            console.error('Failed to save settings:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (key: string, value: string) => {
        setConfigs(configs.map(c => c.key === key ? { ...c, value } : c));
    };

    if (loading) return <div>جاري التحميل...</div>;

    return (
        <div style={{ maxWidth: '800px' }}>
            <h2 style={{ marginBottom: '2rem', color: 'var(--text-main)' }}>إعدادات التواصل والموقع</h2>

            <form onSubmit={handleSubmit} style={{
                background: 'var(--bg-secondary)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
            }}>
                {configs.map((config) => (
                    <div key={config.key} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label style={{ color: 'var(--text-muted)', fontWeight: '600' }}>{config.label}</label>
                        <input
                            type="text"
                            value={config.value}
                            onChange={(e) => handleChange(config.key, e.target.value)}
                            style={{
                                background: 'rgba(0,0,0,0.2)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--text-main)'
                            }}
                        />
                    </div>
                ))}

                <button type="submit" className="btn btn-primary" disabled={saving} style={{ marginTop: '1rem' }}>
                    {saving ? 'جاري الحفظ...' : 'حفظ كافة الإعدادات'}
                </button>
            </form>
        </div>
    );
}
