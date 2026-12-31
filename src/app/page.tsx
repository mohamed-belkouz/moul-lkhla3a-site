import Link from 'next/link';
import StoryCard from '@/components/StoryCard';
import AdSlot from '@/components/AdSlot';
import { categories, sortedStories, YOUTUBE_CHANNEL } from '@/lib/stories';

export default function Home() {
  const latest = sortedStories[0];
  const episodes = sortedStories.filter((s) => s.youtube);
  return (
    <>
      <div className="hero"><div className="wrap hero-in">
        <div className="kicker">قصة جديدة كل نهار · بالدارجة المغربية</div>
        <h1>مول الخلعة</h1>
        <p className="lead">قصص جن، ديور مسكونة، ورعب من قلب المغرب. قرا القصة هنا، ولا سمعها بصوت الراوي في يوتيوب… غير ما تقراهاش بوحدك في الليل.</p>
        <Link className="btn" href={`/story/${latest.slug}`}>قرا أحدث قصة</Link>
        <a className="btn ghost" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">▶ شوف الحلقات في يوتيوب</a>
      </div></div>

      <section><div className="wrap">
        <h2>أحدث القصص</h2>
        <div className="grid">{sortedStories.slice(0, 6).map((s) => <StoryCard key={s.slug} story={s} />)}</div>
        <Link className="btn ghost" href="/stories">كل القصص ←</Link>
      </div></section>

      <section style={{ background: '#0e080a' }}><div className="wrap">
        <h2>تصنيفات الرعب</h2>
        <div className="cat-grid">
          {categories.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="cat">
              <h3>{c.name}</h3><p>{c.description}</p>
            </Link>
          ))}
        </div>
      </div></section>

      <section><div className="wrap">
        <h2>🎬 حلقات يوتيوب</h2>
        <p className="lead">نفس القصص، بصوت مول الخلعة وصور كترافق الحكاية.</p>
        <div className="grid">{episodes.map((s) => <StoryCard key={s.slug} story={s} />)}</div>
        <AdSlot />
      </div></section>
    </>
  );
}
