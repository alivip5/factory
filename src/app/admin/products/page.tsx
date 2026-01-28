'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Products.module.css';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  imagePath: string | null;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id: number) => {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;

    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      setProducts(products.filter(p => p.id !== id));
    } catch (error) {
      console.error('Failed to delete product:', error);
    }
  };

  if (loading) return <div>جاري تحميل المنتجات...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>إدارة المنتجات</h2>
        <Link href="/admin/products/new" className={styles.addBtn}>
          + إضافة منتج جديد
        </Link>
      </div>

      <div className={styles.tableContainer}>
        {products.length === 0 ? (
          <div className={styles.emptyState}>لا يوجد منتجات متاحة حالياً.</div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>الصورة</th>
                <th>اسم المنتج</th>
                <th>الفئة</th>
                <th>السعر</th>
                <th>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    {product.imagePath ? (
                      <img src={product.imagePath} alt={product.name} className={styles.productImage} />
                    ) : (
                      <div className={styles.productImage} />
                    )}
                  </td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.price} ج.م</td>
                  <td className={styles.actions}>
                    <Link href={`/admin/products/${product.id}`} className={styles.editBtn}>
                      تعديل
                    </Link>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className={styles.deleteBtn}
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
