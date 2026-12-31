import type { Metadata } from 'next';
import { YOUTUBE_CHANNEL } from '@/lib/stories';
export const metadata: Metadata = { title: 'اتصل بنا', description: 'تواصل مع مول الخلعة: اقترح قصة، ولا صيفط لينا حكاية وقعات ليك.', alternates: { canonical: '/contact' } };
export default function Contact() {
  return <article className="article"><h1>اتصل بنا</h1>
    <p>عندك قصة رعب وقعات ليك ولا سمعتيها من عند جدك؟ بغيتي تقترح موضوع لحلقة جديدة؟ ولا لاحظتي شي خطأ في الموقع؟</p>
    <p>أسرع طريقة للتواصل هي التعليقات في قناة يوتيوب، ولا رسالة عبر حسابات القناة. كنقراو كلشي، وخا ما كنقدروش نجاوبو على كل رسالة.</p>
    <a className="btn" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">▶ قناة مول الخلعة في يوتيوب</a>
    <p style={{ marginTop: 28, fontSize: 15, color: '#c9b8b1' }}>ملاحظة: القصص اللي كتصيفطو لينا ممكن نعاودو صياغتها وننشروها في الموقع ولا القناة بلا ذكر الاسم، إلا طلبتي العكس.</p>
  </article>;
}
