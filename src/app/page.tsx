import { getProducts, getCategories } from '@/lib/db';
import { Hero } from '@/components/home/Hero';
import { TrustBenefitsStrip } from '@/components/home/TrustBenefitsStrip';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { BestSellers } from '@/components/home/BestSellers';
import { PurityComparison } from '@/components/home/PurityComparison';
import { ReviewsTestimonials } from '@/components/home/ReviewsTestimonials';
import { BrandLogosMarquee } from '@/components/home/BrandLogosMarquee';
import { NewsletterStrip } from '@/components/home/NewsletterStrip';

// Force dynamic rendering to prevent Vercel oversized ISR static HTML payload errors
export const dynamic = 'force-dynamic';

export default async function HomePage() {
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
      <BrandLogosMarquee />
      <NewsletterStrip />
    </div>
  );
}
