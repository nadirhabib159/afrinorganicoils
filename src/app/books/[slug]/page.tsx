import { getBooks } from '@/lib/db';
import { BookDetailClient } from './BookDetailClient';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const books = await getBooks();
  const book = books.find(b => b.slug_en === slug || b.slug_ur === slug);
  if (!book) return { title: 'Unani Book | Yaseen Dawa Khana Dunyapur' };
  return {
    title: `${book.title_en} (${book.title_ur}) | Yaseen Dawa Khana Dunyapur`,
    description: book.description_ur || book.description_en,
  };
}

export default async function BookDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug).toLowerCase();
  const books = await getBooks();
  const book = books.find(b => 
    b.id === slug || 
    (b.slug_en && b.slug_en.toLowerCase() === decoded) || 
    (b.slug_ur && b.slug_ur.toLowerCase() === decoded) ||
    (b.title_en && b.title_en.toLowerCase().replace(/[^a-z0-9]+/g, '-') === decoded)
  );

  if (!book) {
    if (books.length > 0) {
      return <BookDetailClient book={books[0]} relatedBooks={books} />;
    }
    notFound();
  }

  return <BookDetailClient book={book} relatedBooks={books} />;
}
