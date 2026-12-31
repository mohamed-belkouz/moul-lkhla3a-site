import type { Metadata } from 'next';
import SearchStories from '@/components/SearchStories';
export const metadata: Metadata = { title: 'كل قصص الرعب بالدارجة المغربية', description: 'جميع قصص مول الخلعة: قصص جن، ديور مسكونة، قصص واقعية ورعب مغربي، مع البحث والتصفية.', alternates: { canonical: '/stories' } };
export default function StoriesPage() {
  return <section><div className="wrap"><h1 style={{ fontSize: 42 }}>كل القصص</h1><SearchStories /></div></section>;
}
