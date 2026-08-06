import { getProducts, getCategories } from '@/lib/db';
import { Hero } from '@/components/home/Hero';
import { TrustBenefitsStrip } from '@/components/home/TrustBenefitsStrip';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { BestSellers } from '@/components/home/BestSellers';
import { PurityComparison } from '@/components/home/PurityComparison';
import { ReviewsTestimonials } from '@/components/home/ReviewsTestimonials';
import { NewsletterStrip } from '@/components/home/NewsletterStrip';

// Enable Incremental Static Regeneration (ISR) for instant 0ms page opens
export const revalidate = 60;

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getProducts(),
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
