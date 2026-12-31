import Link from 'next/link';
import type { Story } from '@/lib/stories';
import { getCategory } from '@/lib/stories';

export default function StoryCard({ story }: { story: Story }) {
  const cat = getCategory(story.category);
  return (
    <article className="card">
      <Link href={`/story/${story.slug}`}>
        <img src={story.image} alt={story.title} loading="lazy" />
        <div className="pad">
          <div className="meta">{cat?.name} · {story.readMinutes} دقائق قراءة{story.youtube ? ' · 🎬 فيديو' : ''}</div>
          <h3>{story.title}</h3>
          <p>{story.excerpt}</p>
        </div>
      </Link>
    </article>
  );
}
