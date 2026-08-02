import { getProductBySlug, getProducts } from '@/lib/db';
import { ProductDetailClient } from './ProductDetailClient';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Product Details | Yaseen Dawa Khana Dunyapur' };
  return {
    title: `${product.name_en} (${product.name_ur}) | Yaseen Dawa Khana Dunyapur`,
    description: product.short_description_en || product.short_description_ur,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  
  if (!product) {
    // Graceful fallback to first available product if slug match fails
    const allProducts = await getProducts();
    if (allProducts.length > 0) {
      return <ProductDetailClient product={allProducts[0]} relatedProducts={allProducts} />;
    }
    notFound();
  }

  const relatedProducts = await getProducts({ limit: 4 });

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
