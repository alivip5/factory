import ProductForm from "@/components/admin/ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <div>
            <h2 style={{ marginBottom: '2rem', color: 'var(--text-main)' }}>تعديل المنتج</h2>
            <ProductForm productId={id} />
        </div>
    );
}
