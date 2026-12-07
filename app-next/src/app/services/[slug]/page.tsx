import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { servicesData } from '../../../data/servicesData';
import { plumbingServicesData } from '../../../data/plumbingServicesData';
import { locationsData } from '../../../data/locationsData';
import { companyConfig } from '../../../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../../../lib/whatsapp';
import Breadcrumbs from '../../../components/Breadcrumbs';
import Service3DShowcase from '../../../components/services/Service3DShowcase';
import EnquiryForm from '../../../components/ui/EnquiryForm';
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  Info,
  Wrench,
  Layers,
  HelpCircle
} from 'lucide-react';

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// 1. Generate Static Params for all 15 Service Verticals
export async function generateStaticParams() {
  return servicesData.map((svc) => ({
    slug: svc.slug,
  }));
}

// 2. Generate Dynamic SEO Metadata
export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: 'Service Not Found | MA Enterprises',
    };
  }

  const title = `${service.title} in Noida, Ghaziabad & Delhi NCR`;
  const description = `Professional ${service.title.toLowerCase()} in Noida, Greater Noida, Ghaziabad & Delhi by MA Enterprises. Itemized BOQ, specified brands & certified work.`.slice(0, 155);

  return {
    title,
    description,
    alternates: {
      canonical: `https://maenterprises.vercel.app/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} in Noida, Ghaziabad & Delhi NCR | MA Enterprises`,
      description,
      url: `https://maenterprises.vercel.app/services/${service.slug}`,
      siteName: 'MA Enterprises',
      images: [
        {
          url: service.heroImage,
          width: 1200,
          height: 800,
          alt: service.title,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [service.heroImage],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const isPlumbing = service.id === 'plumbing';
  const relatedServices = servicesData
    .filter((s) => s.id !== service.id)
    .slice(0, 4);

  // Schema.org Service Structured Data
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.categoryTag,
    description: service.fullDesc,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: companyConfig.name,
      telephone: companyConfig.phone.primary,
      url: 'https://maenterprises.vercel.app',
    },
    areaServed: [
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Greater Noida' },
      { '@type': 'City', name: 'Ghaziabad' },
      { '@type': 'City', name: 'Delhi' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Rate Card`,
      itemListElement: isPlumbing
        ? plumbingServicesData.map((p, idx) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: p.title,
            description: p.desc,
          },
          price: p.pricing.starting.replace(/[^0-9]/g, '') || undefined,
          priceCurrency: 'INR',
          position: idx + 1,
        }))
        : [
          {
            '@type': 'Offer',
            price: 'Available after site inspection / BOQ',
            priceCurrency: 'INR',
          },
        ],
    },
  };

  // Schema.org FAQPage Structured Data
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  // Schema.org BreadcrumbList Structured Data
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
        name: 'Services',
        item: 'https://maenterprises.vercel.app/#services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: `https://maenterprises.vercel.app/services/${service.slug}`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-800">
      {/* Schema.org Injections */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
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
          { name: 'Services', url: '/#services' },
          { name: service.title, url: `/services/${service.slug}` },
        ]}
      />

      {/* 1. Large Immersive Photographic Hero */}
      <section className="relative w-full min-h-[500px] lg:min-h-[580px] flex items-center bg-slate-950 text-white overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 z-0">
          <Image
            src={service.heroImage}
            alt={`${service.title} architectural execution in Delhi NCR`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{service.categoryTag}</span>
              <span className="text-slate-400">•</span>
              <span>Specialization #0{service.number} of 2</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              {service.title} in Delhi NCR
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal drop-shadow-sm">
              {service.fullDesc}
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-200 backdrop-blur-sm">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Inspection: {service.pricing.inspectionVisit}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-200 backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{service.pricing.warranty}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700 text-slate-200 backdrop-blur-sm">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>Noida • Gr. Noida • Ghaziabad • Delhi</span>
              </div>
            </div>
          </div>

          {/* Quick Consultation CTA Card */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-3xl bg-slate-950/70 backdrop-blur-xl border border-white/20 text-white shadow-2xl space-y-4">
              <div className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                Direct Engineering Desk
              </div>
              <h3 className="text-xl font-bold">Need a Verified Estimate for {service.title}?</h3>
              <p className="text-xs text-slate-300">
                Book a certified site inspection across Delhi NCR. Accurate laser measurements, specified material brands, and itemized BOQ.
              </p>

              <div className="space-y-2.5 pt-2">
                <a
                  href={getWhatsAppEnquiryUrl({
                    section: `Service Detail — ${service.title}`,
                    department: service.categoryTag || 'Plumbing & Civil',
                    serviceName: service.title,
                    price: service.pricing.startingPrice,
                    location: 'Noida, Greater Noida, Ghaziabad & Delhi NCR',
                    details: service.shortDesc || 'Verified site inspection, laser measurements, specified material brands & itemized BOQ.'
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-xl shadow-emerald-950/50 transition-transform hover:scale-105"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Site Consultation</span>
                </a>

                <a
                  href={companyConfig.phone.callingUri}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
                >
                  <Phone className="w-4 h-4 text-sky-400" />
                  <span>Call: {companyConfig.phone.display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Body */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-12">
          {/* Key Technical Highlights */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-amber-600" />
              <span>Key Technical Highlights &amp; Scope</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-slate-800 leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Work Included Detailed Checklist */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
              <Layers className="w-6 h-6 text-emerald-600" />
              <span>What Is Included in {service.title}</span>
            </h2>
            <p className="text-xs text-slate-600">
              Every project is supervised directly by our certified site engineers with strict material batch verification:
            </p>
            <ul className="space-y-3 pt-2">
              {service.workIncluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Interactive 3D Material Studio (Prominent in Tile & Architectural Finishes) */}
          {(service.id === 'tile-installation' ||
            service.id === 'flooring' ||
            service.id === 'interior-design' ||
            service.id === 'complete-renovation') && (
              <Service3DShowcase serviceTitle={service.title} />
            )}

          {/* SPECIAL SECTION FOR PLUMBING: MASTER PLUMBING SERVICES */}
          {isPlumbing && (
            <section className="bg-white p-6 sm:p-8 rounded-3xl border-2 border-sky-500/30 shadow-md space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                    Official 2026 Price List
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    Master Plumbing Services &amp; Rates
                  </h2>
                </div>
                <Link
                  href="/plumbing"
                  className="px-4 py-2 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>View All 48 Plumbing Rates</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <p className="text-xs text-slate-600">
                Below are core plumbing services preserved from the official 2026 Price List. All rates include expert technician labour, transparent inspection diagnostics, and zero-seepage guarantee:
              </p>

              <div className="space-y-4">
                {plumbingServicesData.map((p) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-2xl border border-slate-200 hover:border-amber-400 bg-slate-50/50 hover:bg-white transition-all space-y-3 shadow-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-slate-900 text-amber-400 text-xs font-black flex items-center justify-center">
                          #{p.id}
                        </span>
                        <h3 className="font-bold text-slate-900 text-sm">{p.title}</h3>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                          {p.tag}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-base font-black text-emerald-600">{p.pricing.starting}</span>
                        <a
                          href={getWhatsAppEnquiryUrl({
                            section: 'Master Plumbing Services & Rates',
                            department: 'Plumbing',
                            category: p.tag,
                            serviceName: p.title,
                            price: p.pricing.starting,
                            details: `${p.desc} (Labour: ${p.pricing.labour})`
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs inline-flex items-center gap-1 transition-all"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>Quote</span>
                        </a>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[11px] text-slate-600 border-t border-slate-200/60">
                      <div>
                        <span className="text-slate-400 block">Labour Rate:</span>
                        <span className="font-semibold text-slate-800">{p.pricing.labour}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Turnkey / Materials:</span>
                        <span className="font-semibold text-slate-800">{p.pricing.turnkey}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Inspection Visit:</span>
                        <span className="font-semibold text-slate-800">{p.pricing.visit}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Warranty:</span>
                        <span className="font-semibold text-emerald-700">{p.pricing.warranty}</span>
                      </div>
                    </div>

                    {p.specs && (
                      <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-100/80 text-[11px] text-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {Object.entries(p.specs).map(([k, v]) => (
                          <div key={k}>
                            <strong>{k}:</strong> <span className="text-slate-600">{v}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pricing Policy Container for Non-Plumbing Services */}
          {!isPlumbing && (
            <section className="bg-gradient-to-br from-slate-950 via-[#0a1526] to-slate-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-amber-400">
                  <Info className="w-5 h-5" />
                  <h2 className="text-xl sm:text-2xl font-bold text-white">Transparent 2026 Rate Policy</h2>
                </div>
                <Link
                  href="/plumbing"
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <span>View All 48 Plumbing Rates</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {service.pricing.priceNotes}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Estimated Starting Rate:</span>
                  <span className="font-bold text-amber-400 text-sm mt-0.5 block">{service.pricing.startingPrice}</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Labour Rate:</span>
                  <span className="font-bold text-amber-400 text-sm mt-0.5 block">{service.pricing.labourRate}</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-slate-400 block text-[11px]">Turnkey Material Rate:</span>
                  <span className="font-bold text-amber-400 text-sm mt-0.5 block">{service.pricing.turnkeyRate}</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 italic">
                * To protect homeowners from inaccurate estimates, final rates are provided through a detailed Bill of Quantities (BOQ) following on-site laser measurements.
              </p>
            </section>
          )}

          {/* Supported Brands & Materials */}
          {service.supportedBrands && service.supportedBrands.length > 0 && (
            <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <h2 className="text-2xl font-black text-slate-900">Supported Material Brands &amp; Standards</h2>
              <p className="text-xs text-slate-600">
                We partner with and procure authentic materials directly from industry-leading manufacturers:
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {service.supportedBrands.map((brand) => (
                  <span
                    key={brand}
                    className="px-4 py-2 rounded-xl bg-[#FAF9F6] border border-slate-200 text-xs font-bold text-slate-800"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* 4-Step Engineering Workflow */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Our 4-Step Engineering Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5">
                <div className="text-xs font-black text-amber-700 uppercase">Step 01</div>
                <h4 className="font-bold text-sm text-slate-900">Site Inspection &amp; Laser Scan</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Site engineer visit for precise structural dimensions, moisture assessment, and client requirement gathering.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5">
                <div className="text-xs font-black text-amber-700 uppercase">Step 02</div>
                <h4 className="font-bold text-sm text-slate-900">3D Plan &amp; Itemized BOQ</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Transparent item-by-item Bill of Quantities with specified material brands, timelines, and 3D mockups.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5">
                <div className="text-xs font-black text-amber-700 uppercase">Step 03</div>
                <h4 className="font-bold text-sm text-slate-900">Certified Execution</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Daily supervisor inspection, dust-free tooling, NBC 2016 safety adherence, and milestone reporting.</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5">
                <div className="text-xs font-black text-amber-700 uppercase">Step 04</div>
                <h4 className="font-bold text-sm text-slate-900">Quality Audit &amp; Warranty Card</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Pressure testing, laser alignment verification, deep cleaning, and written warranty card issuance.</p>
              </div>
            </div>
          </section>

          {/* Service FAQs */}
          <section className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-amber-600" />
              <span>Frequently Asked Questions ({service.title})</span>
            </h2>
            <div className="space-y-3 pt-2">
              {service.faqs.map((faq, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5">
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
          <EnquiryForm defaultService={service.title} compact />

          {/* Service Availability across Delhi NCR */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Delhi NCR Regional Hubs</span>
            </h3>
            <p className="text-xs text-slate-600">
              Available across all major sectors and colonies in Delhi NCR:
            </p>
            <div className="space-y-2 pt-1">
              {locationsData.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF9F6] hover:bg-emerald-50 border border-slate-200/80 hover:border-emerald-300 text-xs transition-colors"
                >
                  <span className="font-bold text-slate-800">{loc.city}</span>
                  <span className="text-[11px] text-emerald-700 flex items-center gap-1 font-bold">
                    <span>View Hub</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Related Services */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
              <Wrench className="w-4 h-4 text-amber-600" />
              <span>Related Categories</span>
            </h3>
            <div className="space-y-2">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/services/${rel.slug}`}
                  className="block p-3 rounded-2xl bg-[#FAF9F6] hover:bg-amber-50 border border-slate-200/80 hover:border-amber-300 text-xs transition-colors"
                >
                  <div className="font-bold text-slate-800">{rel.title}</div>
                  <div className="text-[11px] text-slate-500 line-clamp-1">{rel.shortDesc}</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Direct Emergency Contact Box */}
          <div className="bg-gradient-to-br from-slate-950 to-[#07111e] text-white p-6 rounded-3xl border border-slate-800 space-y-3 shadow-lg">
            <h4 className="font-bold text-sm text-amber-400">Emergency &amp; Turnkey Helpline</h4>
            <p className="text-xs text-slate-300">
              Speak directly with an engineer for urgent breakdowns or site inspections:
            </p>
            <a
              href={companyConfig.phone.callingUri}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs border border-slate-700 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{companyConfig.phone.display}</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
