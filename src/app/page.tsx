import { getProducts, getCategories } from '@/lib/db';
import { Hero } from '@/components/home/Hero';
import { TrustBenefitsStrip } from '@/components/home/TrustBenefitsStrip';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { BestSellers } from '@/components/home/BestSellers';
import { DistributorGallery } from '@/components/home/DistributorGallery';
import { PurityComparison } from '@/components/home/PurityComparison';
import { ReviewsTestimonials } from '@/components/home/ReviewsTestimonials';
import { NewsletterStrip } from '@/components/home/NewsletterStrip';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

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
      <DistributorGallery />
      <PurityComparison />
      <ReviewsTestimonials />
      <NewsletterStrip />
    </div>
  );
}
