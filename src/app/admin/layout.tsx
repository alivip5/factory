'use client';

import { useSession, signOut } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import Link from 'next/link';
import { useEffect } from "react";
import styles from './AdminLayout.module.css';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return <div className={styles.loading}>جاري التحميل...</div>;
  }

  if (!session) {
    return null;
  }

  const navItems = [
    { name: 'الرئيسية', path: '/admin', icon: '🏠' },
    { name: 'المنتجات', path: '/admin/products', icon: '📦' },
    { name: 'واجهة الموقع', path: '/admin/hero', icon: '🖼️' },
    { name: 'المميزات', path: '/admin/features', icon: '✨' },
    { name: 'عن المصنع', path: '/admin/about', icon: 'ℹ️' },
    { name: 'الإعدادات', path: '/admin/settings', icon: '⚙️' },
  ];

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2>لوحة التحكم</h2>
          <span>مصنع برج العرب</span>
        </div>

        <nav className={styles.nav}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`${styles.navItem} ${pathname === item.path ? styles.active : ''}`}
            >
              <span className={styles.icon}>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.user}>
            <div className={styles.avatar}>A</div>
            <div className={styles.userInfo}>
              <span className={styles.userName}>{session.user?.name}</span>
              <span className={styles.userRole}>مدير النظام</span>
            </div>
          </div>
          <button onClick={() => signOut()} className={styles.logoutBtn}>
            تسجيل خروج
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <header className={styles.topHeader}>
          <h1>{navItems.find(i => i.path === pathname)?.name || 'لوحة التحكم'}</h1>
        </header>
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
}
