import { getProducts, getCategories } from '@/lib/db';
import { ShopClient } from './ShopClient';

// Enable Incremental Static Regeneration (ISR) for instant 0ms Shop page opens
export const revalidate = 60;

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
