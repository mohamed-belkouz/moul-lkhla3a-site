import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, YOUTUBE_CHANNEL, categories } from '@/lib/stories';

const description = 'مول الخلعة: قصص رعب بالدارجة المغربية كل نهار. قصص جن، ديور مسكونة، قصص واقعية ورعب مغربي، مع حلقات يوتيوب بصوت الراوي.';
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'مول الخلعة — قصص رعب بالدارجة المغربية', template: '%s · مول الخلعة' },
  description,
  keywords: ['قصص رعب بالدارجة المغربية','قصص جن','قصص رعب مغربية','ديور مسكونة','قصص واقعية مرعبة','مول الخلعة','رعب مغربي','قصص رعب قبل النوم'],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: { type: 'website', locale: 'ar_MA', siteName: 'مول الخلعة', title: 'مول الخلعة — قصص رعب بالدارجة المغربية', description, url: '/', images: [{ url: '/images/banner.jpg', alt: 'مول الخلعة — قصص رعب بالدارجة المغربية' }] },
  twitter: { card: 'summary_large_image', title: 'مول الخلعة — قصص رعب بالدارجة المغربية', description, images: ['/images/banner.jpg'] },
  icons: { icon: '/images/logo.png' },
  verification: { google: 'fjKMXeGzDvz95MPyG4b_7t3dIPZv3AhfxyPp6PxBMz8' },
};

const jsonLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: 'مول الخلعة', alternateName: 'Moul Lkhla3a', url: SITE_URL, inLanguage: 'ar-MA', description },
  { '@type': 'Organization', '@id': `${SITE_URL}/#org`, name: 'مول الخلعة', url: SITE_URL, logo: `${SITE_URL}/images/logo.png`, sameAs: [YOUTUBE_CHANNEL] },
]};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="site"><div className="wrap nav">
          <Link href="/" className="brand"><img src="/images/logo.png" alt="مول الخلعة" />مول الخلعة</Link>
          <nav>
            <Link href="/">الرئيسية</Link>
            <Link href="/stories">القصص</Link>
            {categories.map((c) => <Link key={c.slug} href={`/categories/${c.slug}`}>{c.name}</Link>)}
            <Link href="/about">شكون حنا</Link>
            <a className="yt-btn" href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">▶ يوتيوب</a>
          </nav>
        </div></header>
        <main>{children}</main>
        <footer className="site"><div className="wrap foot">
          <div><strong style={{ color: '#fff' }}>مول الخلعة</strong><br />قصص رعب بالدارجة المغربية، قصة جديدة كل نهار.<br />القصص المنشورة هنا أعمال أدبية أصلية، وأي تشابه مع أشخاص حقيقيين فهو من وحي الخيال.</div>
          <div>
            <Link href="/stories">القصص</Link> · <Link href="/about">شكون حنا</Link> · <Link href="/privacy">سياسة الخصوصية</Link> · <Link href="/contact">اتصل بنا</Link><br />
            <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer">قناة مول الخلعة على يوتيوب</a><br />
            © 2027 مول الخلعة
          </div>
        </div></footer>
      </body>
    </html>
  );
}
