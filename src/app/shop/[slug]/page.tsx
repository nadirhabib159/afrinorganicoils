import { getProductBySlug, getProducts } from '@/lib/db';
import { ProductDetailClient } from './ProductDetailClient';
import { notFound } from 'next/navigation';

// Enable Incremental Static Regeneration (ISR) for instant 0ms Product page opens
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Product Details | AFRIN Organic Oils & Perfumes' };
  return {
    title: `${product.name_en} (${product.name_ur || ''}) | AFRIN Organic Oils & Perfumes`,
    description: product.short_description_en || product.short_description_ur,
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  // Run product fetch and related products fetch concurrently in parallel
  const [product, relatedProducts] = await Promise.all([
    getProductBySlug(slug),
    getProducts({ limit: 4 })
  ]);
  
  if (!product) {
    // Graceful fallback to first available product if slug match fails
    const allProducts = await getProducts();
    if (allProducts.length > 0) {
      return <ProductDetailClient product={allProducts[0]} relatedProducts={allProducts} />;
    }
    notFound();
  }

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}
