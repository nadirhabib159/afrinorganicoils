import { getProducts, getCategories } from '@/lib/db';
import { Hero } from '@/components/home/Hero';
import { TrustBenefitsStrip } from '@/components/home/TrustBenefitsStrip';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { BestSellers } from '@/components/home/BestSellers';
import { PurityComparison } from '@/components/home/PurityComparison';
import { ReviewsTestimonials } from '@/components/home/ReviewsTestimonials';
import { NewsletterStrip } from '@/components/home/NewsletterStrip';

// 5-Minute ISR revalidation optimized for Vercel Free Plan (8,640 revalidations/month max)
export const revalidate = 300;

export default async function HomePage() {
  // Fetch top 8 products for Home Page Best Sellers & initial categories to keep payload lightweight (< 50KB)
  const [products, categories] = await Promise.all([
    getProducts({ limit: 8 }),
    getCategories()
  ]);

  return (
    <div className="space-y-0">
      <Hero />
      <TrustBenefitsStrip />
      <CategoryGrid initialCategories={categories} />
      <BestSellers products={products} />
      <PurityComparison />
      <ReviewsTestimonials />
      <NewsletterStrip />
    </div>
  );
}
