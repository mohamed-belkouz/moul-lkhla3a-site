import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import StoryCard from '@/components/StoryCard';
import AdSlot from '@/components/AdSlot';
import { SITE_URL, getCategory, getStory, sortedStories, stories } from '@/lib/stories';

export function generateStaticParams() { return stories.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = getStory(slug);
  if (!s) return {};
  return { title: s.title, description: s.excerpt, alternates: { canonical: `/story/${slug}` },
    openGraph: { type: 'article', locale: 'ar_MA', title: s.title, description: s.excerpt, images: [{ url: s.image, alt: s.title }] } };
}
export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = getStory(slug);
  if (!s) notFound();
  const cat = getCategory(s.category);
  const related = sortedStories.filter((x) => x.slug !== s.slug).slice(0, 3);
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: s.title, description: s.excerpt,
    image: `${SITE_URL}${s.image}`, datePublished: s.date, inLanguage: 'ar-MA',
    author: { '@type': 'Organization', name: 'مول الخلعة' }, publisher: { '@type': 'Organization', name: 'مول الخلعة', logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` } },
    mainEntityOfPage: `${SITE_URL}/story/${s.slug}` };
  const mid = Math.floor(s.body.length / 2);
  return (
    <article className="article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="meta"><Link href={`/categories/${s.category}`}>{cat?.name}</Link> · {s.date} · {s.readMinutes} دقائق قراءة</div>
      <h1>{s.title}</h1>
      <p style={{ color: '#c9b8b1' }}>{s.excerpt}</p>
      <img className="hero-img" src={s.image} alt={s.title} />
      {s.body.slice(0, mid).map((p, i) => <p key={i}>{p}</p>)}
      <AdSlot />
      {s.body.slice(mid).map((p, i) => <p key={i}>{p}</p>)}
      {s.fictional && <p style={{ fontSize: 14, color: '#9b8880' }}>هذه القصة عمل أدبي أصلي من وحي الخيال، كتب خصيصا لمول الخلعة.</p>}
      {s.youtube && <a className="btn" href={s.youtube} target="_blank" rel="noopener noreferrer">▶ سمع الحلقة كاملة في يوتيوب</a>}
      <h2 style={{ marginTop: 56 }}>قصص أخرى غادي تعجبك</h2>
      <div className="grid">{related.map((r) => <StoryCard key={r.slug} story={r} />)}</div>
    </article>
  );
}
