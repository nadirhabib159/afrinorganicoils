import { getProducts, getCategories } from '@/lib/db';
import { ShopClient } from './ShopClient';

// 5-Minute ISR revalidation optimized for Vercel Free Plan
export const revalidate = 300;

export default async function ShopPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { category, search } = await searchParams;

  const [products, categories] = await Promise.all([
    getProducts({ categorySlug: category, search: search, limit: 24 }),
    getCategories()
  ]);

  return <ShopClient initialProducts={products} categories={categories} />;
}
