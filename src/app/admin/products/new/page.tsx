import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
    return (
        <div>
            <h2 style={{ marginBottom: '2rem', color: 'var(--text-main)' }}>إضافة منتج جديد</h2>
            <ProductForm />
        </div>
    );
}
