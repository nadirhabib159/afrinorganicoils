import { getProducts, getCategories } from '@/lib/db';
import { ShopClient } from './ShopClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function ShopPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string; search?: string }>;
}) {
  const { category, search } = await searchParams;

  const [products, categories] = await Promise.all([
    getProducts({ categorySlug: category, search: search }),
    getCategories()
  ]);

  return <ShopClient initialProducts={products} categories={categories} />;
}
