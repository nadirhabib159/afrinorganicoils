import { getProducts, getCategories, getPractitioners } from '@/lib/db';
import { Hero } from '@/components/home/Hero';
import { TrustBenefitsStrip } from '@/components/home/TrustBenefitsStrip';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { BestSellers } from '@/components/home/BestSellers';
import { PurityComparison } from '@/components/home/PurityComparison';
import { HikmatBooksPromo } from '@/components/home/HikmatBooksPromo';
import { MeetHakeem } from '@/components/home/MeetHakeem';
import { ReviewsTestimonials } from '@/components/home/ReviewsTestimonials';
import { NewsletterStrip } from '@/components/home/NewsletterStrip';

export const revalidate = 60; // Revalidate static data every 60 seconds

export default async function HomePage() {
  const [products, categories, practitioners] = await Promise.all([
    getProducts(),
    getCategories(),
    getPractitioners()
  ]);

  return (
    <div className="space-y-0">
      <Hero />
      <TrustBenefitsStrip />
      <CategoryGrid categories={categories} />
      <BestSellers products={products} />
      <PurityComparison />
      <HikmatBooksPromo />
      <MeetHakeem practitioners={practitioners} />
      <ReviewsTestimonials />
      <NewsletterStrip />
    </div>
  );
}
