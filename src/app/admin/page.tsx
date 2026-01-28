import { prisma } from "@/lib/prisma";
import styles from './AdminHome.module.css';

async function getStats() {
    const productsCount = await prisma.product.count();
    const messagesCount = await prisma.message.count();
    // const projectsCount = await prisma.project.count();

    return {
        productsCount,
        messagesCount,
        // projectsCount
    };
}

export default async function AdminPage() {
    const stats = await getStats();

    return (
        <div className={styles.container}>
            <div className={styles.welcomeSection}>
                <h2>مرحباً بك في لوحة التحكم</h2>
                <p>يمكنك إدارة محتوى الموقع من هنا بسهولة.</p>
            </div>

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.icon}>📦</div>
                    <div className={styles.statInfo}>
                        <h3>المنتجات</h3>
                        <p>{stats.productsCount}</p>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.icon}>✉️</div>
                    <div className={styles.statInfo}>
                        <h3>الرسائل</h3>
                        <p>{stats.messagesCount}</p>
                    </div>
                </div>

                {/* <div className={styles.statCard}>
          <div className={styles.icon}>🏗️</div>
          <div className={styles.statInfo}>
            <h3>المشاريع</h3>
            <p>{stats.projectsCount}</p>
          </div>
        </div> */}
            </div>
        </div>
    );
}
