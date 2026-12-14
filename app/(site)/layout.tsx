import Navbar from '../components/Navbar/index';
import Footer from '../components/Footer/index';
import Breadcrumbs from '../components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Bytzon | Software Development & AI Solutions',
  description:
    'Bytzon delivers software development, web design, mobile apps, AI solutions, and technology consulting for businesses worldwide.',
  canonical: 'https://www.bytzon.com',
  keywords: [
    'Bytzon',
    'software development',
    'web design',
    'mobile app development',
    'AI solutions',
    'technology consulting',
  ],
});

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className="fixed inset-0 -z-10 bg-white">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <Navbar />
      <main className="relative z-10">
        <Breadcrumbs />
        {children}
      </main>
      <Footer />
    </>
  )
}
