'use client';
import { useMemo, useState } from 'react';
import StoryCard from './StoryCard';
import { categories, sortedStories } from '@/lib/stories';

export default function SearchStories() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('all');
  const list = useMemo(() => sortedStories.filter((s) =>
    (cat === 'all' || s.category === cat) &&
    (q.trim() === '' || s.title.includes(q) || s.excerpt.includes(q))), [q, cat]);
  return (
    <>
      <div className="searchbar">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="قلب على قصة… مثلا: جن، دار، بير" aria-label="البحث في القصص" />
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="التصنيف">
          <option value="all">كل التصنيفات</option>
          {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      {list.length === 0
        ? <p>ما لقينا حتى قصة بهاد البحث. جرب كلمة أخرى.</p>
        : <div className="grid">{list.map((s) => <StoryCard key={s.slug} story={s} />)}</div>}
    </>
  );
}
