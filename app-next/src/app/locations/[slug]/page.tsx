import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { locationsData } from '../../../data/locationsData';
import { servicesData } from '../../../data/servicesData';
import { companyConfig } from '../../../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../../../lib/whatsapp';
import Breadcrumbs from '../../../components/Breadcrumbs';
import EnquiryForm from '../../../components/ui/EnquiryForm';
import {
  MapPin,
  Phone,
  MessageCircle,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Clock,
  ArrowRight,
  HardHat,
  HelpCircle,
  Sparkles
} from 'lucide-react';

interface LocationPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// 1. Generate Static Params for the 4 Approved Delhi NCR Locations
export async function generateStaticParams() {
  return locationsData.map((loc) => ({
    slug: loc.slug,
  }));
}

// 2. Dynamic SEO Metadata for Each City
export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    return {
      title: 'Location Not Found | MA Enterprises',
    };
  }

  const title = `Plumbing & Civil Services in ${location.city} | MA Enterprises`;
  const description = `Professional plumbing engineering, CPVC piping, sanitaryware, and civil pipeline contracting in ${location.city} by MA Enterprises. Standardized 2026 rates.`.slice(0, 155);

  return {
    title,
    description,
    alternates: {
      canonical: `https://maenterprises.vercel.app/locations/${location.slug}`,
    },
    openGraph: {
      title: `Plumbing & Civil Services in ${location.city} | MA Enterprises`,
      description,
      url: `https://maenterprises.vercel.app/locations/${location.slug}`,
      siteName: 'MA Enterprises',
      images: [
        {
          url: 'https://maenterprises.vercel.app/assets/about-building-hd.jpg',
          width: 1200,
          height: 630,
          alt: `MA Enterprises ${location.city}`,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['https://maenterprises.vercel.app/assets/about-building-hd.jpg'],
    },
  };
}

export default async function LocationDetailPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = locationsData.find((l) => l.slug === slug);

  if (!location) {
    notFound();
  }

  const otherLocations = locationsData.filter((l) => l.slug !== location.slug);

  // Schema.org LocalBusiness with specific areaServed
  const locationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: `${companyConfig.name} - ${location.city} Hub`,
    telephone: companyConfig.phone.primary,
    url: `https://maenterprises.vercel.app/locations/${location.slug}`,
    description: location.description,
    areaServed: {
      '@type': 'City',
      name: location.city,
      containedInPlace: {
        '@type': 'State',
        name: location.state,
      },
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: location.city,
      addressRegion: location.state,
      addressCountry: 'IN',
    },
  };

  // Schema.org FAQPage for Local FAQs
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: location.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  // Schema.org BreadcrumbList
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://maenterprises.vercel.app',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Locations',
        item: 'https://maenterprises.vercel.app/#locations',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: location.city,
        item: `https://maenterprises.vercel.app/locations/${location.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Schema.org Injections */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { name: 'Locations', url: '/#locations' },
          { name: `${location.city}, ${location.region}`, url: `/locations/${location.slug}` },
        ]}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#071c36] via-[#09223e] to-[#0d3158] text-white py-14 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{location.city} Regional Service Hub</span>
              <span className="text-slate-400">•</span>
              <span>{location.region}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              Plumbing &amp; Civil Services in {location.city}
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {location.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200">
                <Clock className="w-3.5 h-3.5 text-sky-400" />
                <span>Same-Day Site Inspection in {location.city}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% Supervised &amp; Guaranteed Execution</span>
              </div>
            </div>
          </div>

          {/* Direct Consultation Card */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-2xl space-y-4">
              <div className="text-xs uppercase tracking-wider text-emerald-300 font-bold">
                Local Site Engineer Contact
              </div>
              <h3 className="text-xl font-bold">Booking Work in {location.city}?</h3>
              <p className="text-xs text-slate-300">
                Book a certified site inspection across any sector or society in {location.city}. Site inspection charges remain separate from work charges.
              </p>

              <div className="space-y-2.5 pt-2">
                <a
                  href={getWhatsAppEnquiryUrl({
                    section: `Service Area Page — ${location.city}`,
                    department: 'Plumbing & Civil',
                    serviceName: `Site Inspection & Work Booking in ${location.city}`,
                    location: `${location.city} (${location.featuredAreas.slice(0, 3).join(', ')})`,
                    details: `Local technician dispatch across ${location.city} sectors & societies. Site inspection charges remain separate from work charges.`
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-950/40 transition-transform hover:scale-105"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Site Visit Booking</span>
                </a>

                <a
                  href={companyConfig.phone.callingUri}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700 transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-400" />
                  <span>Call: {companyConfig.phone.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          {/* Sector Coverage Grid */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-6 h-6 text-emerald-600" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Key Neighborhoods &amp; Sectors Covered in {location.city}
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Our dedicated teams and transport vans operate across these core corridors and micro-markets:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {location.featuredAreas.map((area, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-semibold text-slate-800">{area}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Regional Solutions & Service Highlights */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-sky-600" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Specialized Solutions for {location.city} Properties
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Engineering solutions tailored to {location.city}&apos;s water salinity, structural guidelines, and society requirements:
            </p>
            <ul className="space-y-2.5 pt-1">
              {location.serviceCoverageHighlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Core Specializations in This Location */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                  Confirmed 2026 Price Lists
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Plumbing &amp; Civil Services in {location.city}
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  href="/plumbing"
                  className="text-xs font-bold text-sky-600 hover:text-sky-700 flex items-center gap-1"
                >
                  <span>48 Plumbing Rates</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/plumbing"
                className="p-5 rounded-2xl border border-slate-200 hover:border-sky-400 bg-slate-50 hover:bg-white transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    Plumbing &amp; Sanitary Solutions
                  </span>
                  <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded">
                    48 Rates
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Concealed CPVC piping, wall-hung WC, shower diverters, kitchen sinks, drainage stacks, and complete flat packages.
                </p>
              </Link>

              <Link
                href="/#contractor-showcase"
                className="p-5 rounded-2xl border border-slate-200 hover:border-amber-400 bg-slate-50 hover:bg-white transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    Civil, Sewer &amp; Pipeline Works
                  </span>
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                    Contractor Rates
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  External sewer lines, drain trenches, brick &amp; RCC inspection chambers, and main water supply pipelines.
                </p>
              </Link>
            </div>
          </section>

          {/* Localized City FAQs */}
          <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-sky-600" />
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Frequently Asked Questions ({location.city})
              </h2>
            </div>
            <div className="space-y-3 pt-2">
              {location.faqs.map((faq, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                  <h4 className="font-bold text-sm text-slate-900">{faq.question}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Direct Instant Booking / Enquiry Form */}
          <EnquiryForm defaultLocation={location.city} compact />

          {/* Other Delhi NCR Service Hubs */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Other Delhi NCR Hubs</span>
            </h3>
            <div className="space-y-2">
              {otherLocations.map((other) => (
                <Link
                  key={other.slug}
                  href={`/locations/${other.slug}`}
                  className="block p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-100 hover:border-emerald-200 text-xs transition-colors"
                >
                  <div className="font-bold text-slate-800">{other.city}</div>
                  <div className="text-[11px] text-slate-500 line-clamp-1">{other.featuredAreas[0]}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Strict Geographic Policy Alert */}
          <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-800 space-y-1.5">
            <div className="font-bold flex items-center gap-1.5 text-slate-900">
              <HardHat className="w-4 h-4 text-sky-600" />
              <span>Delhi NCR Strict Regional Scope</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              MA Enterprises operates strictly and exclusively across Noida, Greater Noida, Ghaziabad, and Delhi to ensure prompt response times and certified quality standards.
            </p>
          </div>

          {/* Direct Consultation Box */}
          <div className="bg-gradient-to-br from-[#071c36] to-[#041021] text-white p-6 rounded-2xl border border-slate-800 space-y-3">
            <h4 className="font-bold text-sm text-sky-400">{location.city} Field Desk</h4>
            <p className="text-xs text-slate-300">
              Need immediate technical inspection or society gate pass documentation?
            </p>
            <a
              href={companyConfig.phone.callingUri}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-sky-400" />
              <span>{companyConfig.phone.display}</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
