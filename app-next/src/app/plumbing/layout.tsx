import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Plumbing Services & 2026 Rate List in Noida, Greater Noida & Ghaziabad',
  description:
    'Explore 48 standardized plumbing services with 2026 rates: CPVC concealed piping, bathroom & toilet fittings, kitchen sinks, water tank & pump connections in Delhi NCR. Call 8800984286.',
  alternates: {
    canonical: 'https://maenterprises.vercel.app/plumbing',
  },
  openGraph: {
    title: '48 Plumbing Services & 2026 Rate List | MA Enterprises Delhi NCR',
    description:
      'Transparent 2026 plumbing rates for Noida, Greater Noida, Ghaziabad (Masuri) & Delhi NCR.',
    url: 'https://maenterprises.vercel.app/plumbing',
    images: ['/assets/hero-plumbing-sanitary-hd.png'],
  },
};

export default function PlumbingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
