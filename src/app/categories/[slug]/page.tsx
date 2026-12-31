import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StoryCard from '@/components/StoryCard';
import { categories, getCategory, storiesByCategory } from '@/lib/stories';
export function generateStaticParams() { return categories.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const cat = getCategory(slug);
  if (!cat) return {};
  return { title: cat.name, description: cat.description, alternates: { canonical: `/categories/${slug}` } };
}
export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const cat = getCategory(slug);
  if (!cat) notFound();
  const list = storiesByCategory(slug);
  return <section><div className="wrap"><h1 style={{ fontSize: 42 }}>{cat.name}</h1><p className="lead">{cat.description}</p>
    <div className="grid">{list.map((s) => <StoryCard key={s.slug} story={s} />)}</div></div></section>;
}
