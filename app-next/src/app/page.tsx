'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PhotographicHero from '../components/hero/PhotographicHero';
import EnquiryForm from '../components/ui/EnquiryForm';
import {
  all77Services,
  visitAndInspectionCharges,
  contractorIndicativeRates,
  contractorCoreServices
} from '../data/rateCard2026';
import { locationsData } from '../data/locationsData';
import { companyConfig } from '../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';
import {
  Wrench,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  MapPin,
  Clock,
  Search,
  MessageCircle,
  Phone,
  AlertCircle,
  FileText,
  Sparkles,
  ClipboardCheck,
  Gauge,
  Award,
  Layers,
  LayoutGrid,
  List,
  RotateCcw,
  X,
  ExternalLink
} from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'all' | 'plumbing'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [templateModalOpen, setTemplateModalOpen] = useState(false);

  // Distinct categories based on active department tab
  const availableCategories = React.useMemo(() => {
    const list = activeTab === 'all' 
      ? all77Services 
      : all77Services.filter(s => s.serviceType === activeTab);
    return Array.from(new Set(list.map(s => s.category)));
  }, [activeTab]);

  const filteredRates = all77Services.filter((svc) => {
    const matchesTab = activeTab === 'all' || svc.serviceType === activeTab;
    const matchesCategory = selectedCategory === 'all' || svc.category === selectedCategory;
    const matchesSearch =
      svc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      svc.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (svc.description && svc.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesCategory && matchesSearch;
  });

  // 4 High-Impact Featured Plumbing Services
  const featuredServices = [
    // Plumbing
    {
      id: 'plumb-cpvc-concealed-bath',
      name: 'CPVC Concealed Bathroom Fitting',
      category: 'Bathroom Plumbing',
      type: 'plumbing' as const,
      price: '₹9,000',
      unit: 'starting price',
      description: 'Concealed CPVC hot & cold water piping within wall chases with zero-leak hydrostatic pressure testing.',
      image: '/assets/hd-plumbing-pipes.jpg'
    },
    {
      id: 'plumb-wallhung-wc',
      name: 'Wall Hung WC Installation',
      category: 'Toilet Fitting',
      type: 'plumbing' as const,
      price: '₹3,000',
      unit: 'starting price',
      description: 'Mounting designer wall-hung commode on concealed frame, inlet/outlet gasket fitting & weight testing.',
      image: '/assets/wall-hung-wc-installation.jpg'
    },
    {
      id: 'plumb-diverter-3in1',
      name: '3-in-1 Diverter Installation',
      category: 'Shower Systems',
      type: 'plumbing' as const,
      price: '₹1,800',
      unit: 'starting price',
      description: 'Concealed 3-way diverter valve body mounting controlling rain shower, hand shower, and spout.',
      image: '/assets/diverter-3in1-installation.jpg'
    },
    {
      id: 'plumb-pkg-2bhk',
      name: 'Complete 2 BHK Plumbing Package',
      category: 'Full Apartment',
      type: 'plumbing' as const,
      price: '₹45,000',
      unit: 'starting price',
      description: 'Turnkey 2 BHK flat plumbing: 2 bathrooms, 1 kitchen, balcony washing points, main header, and testing.',
      image: '/assets/complete-2bhk-plumbing-package.jpg'
    }
  ];

  const localFaqs = [
    {
      q: 'What are the plumber visit charges in Noida, Greater Noida, and Ghaziabad?',
      a: 'Standard site visit and plumbing inspection starts from ₹1,000 in Greater Noida, Noida, Ghaziabad (Masuri), and Delhi NCR. Emergency breakdown visits are ₹3,000. Inspection fees remain separate from final material or labour bills.'
    },
    {
      q: 'Which local areas does MA Enterprises cover?',
      a: 'We are headquartered in Begampur, Greater Noida (201306) with an operational hub in Masuri, Ghaziabad, and serve Noida, Noida Extension, Greater Noida West, Indirapuram, Crossings Republik, and Delhi NCR.'
    },
    {
      q: 'Do you handle external sewer line laying, drain trenches, and RCC/brick chambers?',
      a: 'Yes. We execute turnkey civil plumbing contracts including underground SWR sewer lines, storm drain pipelines, brick masonry chambers, and heavy-duty RCC inspection chambers with standardized 2026 contractor rates.'
    },
    {
      q: 'Do you perform pressure testing on concealed CPVC bathroom pipelines?',
      a: 'Yes. Every concealed CPVC hot and cold water pipeline undergoes hydrostatic pressure testing before wall plastering and tiling to prevent hidden seepage.'
    },
    {
      q: 'How can I book a plumber or get an exact quotation?',
      a: 'You can call or WhatsApp 8800984286 directly from any service card on this page to share your site location and receive an itemized 2026 rate estimate.'
    }
  ];

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Plumber', 'HomeAndConstructionBusiness'],
    name: 'MA Enterprises',
    url: 'https://maenterprises.vercel.app',
    logo: 'https://maenterprises.vercel.app/assets/ma-enterprises-header-logo-clean.png',
    image: 'https://maenterprises.vercel.app/assets/hero-plumbing-sanitary-hd.png',
    telephone: '+91-8800984286',
    priceRange: '₹150 - ₹45,000',
    description:
      'Certified plumbing engineering and civil sewer pipeline contracting in Begampur (Greater Noida), Masuri (Ghaziabad), Noida, and Delhi NCR with standardized 2026 rates.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Begampur',
      addressLocality: 'Greater Noida',
      addressRegion: 'Uttar Pradesh',
      postalCode: '201306',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 28.4744,
      longitude: 77.504
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '21:00'
      }
    ],
    areaServed: [
      'Noida',
      'Greater Noida',
      'Begampur',
      'Noida Extension',
      'Ghaziabad',
      'Masuri',
      'Indirapuram',
      'Delhi NCR'
    ]
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: localFaqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };

  return (
    <div className="bg-[#FAF9F6] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO SECTION */}
      <PhotographicHero />

      {/* 2. STATS & CREDIBILITY STRIP */}
      <section className="bg-[#0B1F5C] text-white py-6 px-4 border-b border-blue-900/60 shadow-inner">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3 border-r border-blue-800/60">
            <div className="text-2xl sm:text-3xl font-black text-sky-400">48</div>
            <div className="text-xs text-slate-200 font-medium">Plumbing Services (2026)</div>
          </div>
          <div className="p-3 sm:border-r border-blue-800/60">
            <div className="text-2xl sm:text-3xl font-black text-amber-400">6+</div>
            <div className="text-xs text-slate-200 font-medium">Civil &amp; Pipeline Works</div>
          </div>
          <div className="p-3 border-r border-blue-800/60">
            <div className="text-2xl sm:text-3xl font-black text-white">8</div>
            <div className="text-xs text-slate-200 font-medium">Clear Visit &amp; Inspection Fees</div>
          </div>
          <div className="p-3">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400">4 Hubs</div>
            <div className="text-xs text-slate-200 font-medium">Noida, Gr. Noida, Ghaziabad, Delhi</div>
          </div>
        </div>
      </section>

      {/* 3. DUAL SPECIALIZATION: PLUMBING & CIVIL WORKS */}
      <section className="max-w-7xl mx-auto px-4 py-16 sm:py-20">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#0B1F5C] text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-[#1E9BF0]" />
            <span>CONFIRMED SERVICES</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
            Our Core Specializations
          </h2>
          <p className="text-sm text-slate-600">
            Professional engineering and certified technician dispatch across Delhi NCR with standardized 2026 price lists.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Plumbing */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <Image
                src="/assets/plumbing-sanitary-solutions-hd.jpg"
                alt=""
                aria-hidden="true"
                fill
                className="object-cover blur-md scale-110 opacity-60"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <Image
                src="/assets/plumbing-sanitary-solutions-hd.jpg"
                alt="Plumbing & Sanitary Solutions - Concealed CPVC, Bathroom Fittings, Wall-Hung WC & PVC Drainage"
                fill
                className="relative z-10 object-contain group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="absolute top-4 left-4 z-20 p-2.5 rounded-xl bg-white/90 backdrop-blur-md text-[#1E9BF0] shadow">
                <Wrench className="w-6 h-6" />
              </div>
              <div className="absolute top-4 right-4 z-20 text-xs font-bold text-white bg-[#0B1F5C]/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                48 Services Listed
              </div>
              <div className="absolute bottom-4 left-4 right-4 z-20">
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-sky-300 transition-colors">
                  Plumbing &amp; Sanitary Solutions
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  Concealed CPVC hot &amp; cold water supply, bathroom sanitary fittings, wall-hung WC installation, PVC drainage pipelines, and complete flat plumbing packages.
                </p>

                <ul className="text-xs text-slate-700 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Bathroom Sada Fitting (₹8,000) &amp; Premium (₹12,000)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Concealed CPVC Bathroom Piping (₹9,000)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Complete 2/3/4 BHK Plumbing Packages from ₹45,000</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Plumbing Site Inspection: <strong>₹1,500</strong></span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/plumbing"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1E9BF0] hover:text-[#0B1F5C] transition-colors"
                >
                  <span>View Full 48 Plumbing Rates</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={getWhatsAppEnquiryUrl({
                    section: 'Core Specializations',
                    department: 'Plumbing & Sanitary Solutions',
                    serviceName: 'Plumbing & Sanitary Solutions (48 Services)',
                    price: '₹8,000 – ₹45,000+',
                    details: 'Bathroom Sada (₹8,000) & Premium (₹12,000), Concealed CPVC (₹9,000), Complete 2/3/4 BHK Packages (from ₹45,000). Site Inspection: ₹1,500.'
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#1E9BF0] text-white font-bold text-xs hover:bg-[#1880c7] transition-colors shadow-sm"
                >
                  Book Plumber
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: Civil & Pipeline Contracting */}
          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group">
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <Image
                src="/assets/civil-sewer-pipeline-contracting-hd.jpg"
                alt=""
                aria-hidden="true"
                fill
                className="object-cover blur-md scale-110 opacity-60"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <Image
                src="/assets/civil-sewer-pipeline-contracting-hd.jpg"
                alt="Civil, Sewer & Pipeline Contracting - External Sewer Lines, Drain Networks, RCC Chambers & Main Water Pipelines"
                fill
                className="relative z-10 object-contain group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
              <div className="absolute top-4 left-4 z-20 p-2.5 rounded-xl bg-white/90 backdrop-blur-md text-amber-600 shadow">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="absolute top-4 right-4 z-20 text-xs font-bold text-white bg-amber-600/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                Contractor Rates
              </div>
              <div className="absolute bottom-4 left-4 right-4 z-20">
                <h3 className="text-xl sm:text-2xl font-black text-white group-hover:text-amber-300 transition-colors">
                  Civil, Sewer &amp; Pipeline Contracting
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  External sewer line laying, drain line networks, RCC and brick inspection chambers, main water pipelines, and turnkey civil plumbing contracts.
                </p>

                <ul className="text-xs text-slate-700 space-y-2.5 mb-6">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Sewer &amp; Drain Pipe Line: ₹350 – 650 / Meter</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Water Pipeline Work: ₹250 – 450 / Meter</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Brick Chamber (₹5,000–9,000) &amp; RCC Chamber (₹7,000–12,000)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Detailed Site Inspection + BOQ: <strong>₹3,500</strong></span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/#contractor-showcase"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-600 hover:text-[#0B1F5C] transition-colors"
                >
                  <span>View Civil Contractor Rates</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={getWhatsAppEnquiryUrl({
                    section: 'Core Specializations',
                    department: 'Civil & Plumbing Contractor',
                    serviceName: 'Civil, Sewer & Pipeline Contracting',
                    price: '₹250 – ₹12,000',
                    details: 'Sewer & Drain Line (₹350–650/m), Water Pipeline (₹250–450/m), Brick Chamber (₹5,000–9,000), RCC Chamber (₹7,000–12,000). Detailed Site Inspection + BOQ: ₹3,500.'
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#0B1F5C] text-white font-bold text-xs hover:bg-[#1E9BF0] transition-colors shadow-sm"
                >
                  Book Contractor
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ATTRACTIVE FEATURED SERVICES SHOWCASE (8 CARDS) */}
      <section className="bg-white py-16 sm:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0B1F5C] text-xs font-bold border border-blue-100">
                <Sparkles className="w-3.5 h-3.5 text-[#1E9BF0]" />
                <span>POPULAR SOLUTIONS</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Featured Plumbing Services
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Verified high-demand services backed by official 2026 starting rates, professional photography, and instant WhatsApp booking.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href="/plumbing"
                className="px-4 py-2 rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-100 font-bold text-xs transition-colors"
              >
                All 48 Plumbing Services
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((svc) => (
              <div
                key={svc.id}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 hover:border-[#1E9BF0]/60 hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                  <Image
                    src={svc.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    className="object-cover blur-md scale-110 opacity-55"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <Image
                    src={svc.image}
                    alt={svc.name}
                    fill
                    className="relative z-10 object-contain group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute top-3 left-3 z-20">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-md backdrop-blur-sm shadow-xs ${
                        svc.type === 'plumbing'
                          ? 'bg-sky-900/90 text-sky-200 border border-sky-700/50'
                          : 'bg-amber-900/90 text-amber-200 border border-amber-700/50'
                      }`}
                    >
                      {svc.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-bold text-sm sm:text-base text-slate-900 group-hover:text-[#1E9BF0] transition-colors leading-snug">
                      {svc.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2 line-clamp-2">
                      {svc.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Starting At</span>
                      <span className="text-lg font-black text-[#0B1F5C] font-mono">{svc.price}</span>
                    </div>

                    <a
                      href={getWhatsAppEnquiryUrl({
                        section: 'Featured Plumbing Services',
                        department: 'Plumbing',
                        category: svc.category,
                        serviceName: svc.name,
                        price: svc.price,
                        unit: svc.unit,
                        details: svc.description
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Quote</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIAL CONTRACTOR TEMPLATE SHOWCASE: CIVIL & PLUMBING CONTRACTOR */}
      <section id="contractor-showcase" className="bg-gradient-to-b from-white via-slate-50 to-white py-16 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#0B1F5C] to-[#1E9BF0] text-white text-xs font-bold shadow-md">
              <Award className="w-4 h-4 text-amber-400" />
              <span>M A ENTERPRISES — PLUMBING &amp; CIVIL CONTRACTOR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Civil &amp; Plumbing Contractor Services
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              <span className="text-[#1E9BF0] font-bold">Build Better... Live Better...</span> • Your Trusted Contractor across Ghaziabad City (Masuri), Noida, Greater Noida &amp; Delhi NCR
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 text-xs font-bold text-slate-600">
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 flex items-center gap-1">
                ⭐ Quality Work Our Priority
              </span>
              <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-200 flex items-center gap-1">
                👥 One Team... Multiple Solutions...
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 flex items-center gap-1">
                🛡️ Professional Service • Transparent Deal
              </span>
            </div>
          </div>

          {/* 7 Core Services Horizontal Grid (Exact from Official Flyer) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                  <span className="w-2.5 h-6 rounded-full bg-[#1E9BF0]" />
                  <span>Our 7 Core Contracting Services</span>
                </h3>
                <p className="text-xs text-slate-500">Itemized civil and plumbing infrastructure services</p>
              </div>
              <span className="text-xs font-bold text-sky-600 hidden sm:inline-block">Standardized Indicative Rates</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4">
              {contractorCoreServices.map((svc) => (
                <div
                  key={svc.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#1E9BF0] shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
                      <Image
                        src={svc.image}
                        alt=""
                        aria-hidden="true"
                        fill
                        className="object-cover blur-md scale-110 opacity-55"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 15vw"
                      />
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        fill
                        className="relative z-10 object-contain group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 15vw"
                      />
                    </div>
                    <div className="p-2.5 sm:p-3 space-y-1">
                      <h4 className="text-xs font-black text-slate-900 line-clamp-2 leading-snug">{svc.title}</h4>
                      <div className="text-xs font-mono font-bold text-[#0B1F5C]">{svc.rate}</div>
                      <p className="text-[10px] text-slate-500 line-clamp-2 leading-tight">{svc.desc}</p>
                    </div>
                  </div>

                  <div className="p-2.5 pt-0">
                    <a
                      href={getWhatsAppEnquiryUrl({
                        section: '7 Core Contracting Services',
                        department: 'Civil & Plumbing Contractor',
                        serviceName: svc.title,
                        price: svc.rate,
                        details: svc.desc
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-1.5 rounded-lg bg-[#0B1F5C] hover:bg-[#1E9BF0] text-white font-bold text-[10px] flex items-center justify-center gap-1 transition-colors"
                    >
                      <MessageCircle className="w-3 h-3 text-emerald-400" />
                      <span>Book</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Column Block: Indicative Rate List + Payment Terms + Why Choose Us / Flyer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Column 1: Official Indicative Rate List (7 spans) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-2.5 py-1 rounded-md">
                    OFFICIAL CONTRACTOR RATES
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                    Rate List (Indicative)
                  </h3>
                  <p className="text-xs text-slate-500">Standard rates per point, meter, bath and chamber unit</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
                    7 Standardized Items
                  </span>
                </div>
              </div>

              <div className="divide-y divide-slate-100 overflow-hidden">
                {contractorIndicativeRates.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 px-2 rounded-xl transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">{item.name}</span>
                          {item.badge && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1">{item.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                      <div className="text-left sm:text-right">
                        <span className="font-mono font-black text-sm sm:text-base text-[#0B1F5C] block">
                          {item.rateRange}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">/{item.unit}</span>
                      </div>

                      <a
                        href={getWhatsAppEnquiryUrl({
                          section: 'Official Contractor Indicative Rate List',
                          department: 'Civil & Plumbing Contractor',
                          category: item.badge || 'Indicative Rate',
                          serviceName: item.name,
                          price: item.rateRange,
                          unit: item.unit,
                          details: item.description
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  Indicative contracting rates apply across residential, commercial and infrastructure projects. Final billing based on site measurements and approved BOQ.
                </span>
              </div>
            </div>

            {/* Column 2: Payment Terms & Why Choose Us & Template Preview (5 spans) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Payment Terms Card (30% - 40% - 30%) */}
              <div className="bg-[#0B1F5C] text-white rounded-3xl p-6 sm:p-7 border border-blue-900 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-6 rounded-full bg-amber-400" />
                    <h3 className="text-xl font-black tracking-tight text-white">Payment Terms</h3>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 font-mono text-xs font-bold">
                    Standard Milestones
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-2">
                  {/* 30% Advance */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 sm:p-4 border border-white/15 text-center space-y-1">
                    <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-xs sm:text-base font-mono inline-block shadow-md">
                      30%
                    </span>
                    <h4 className="font-black text-[11px] sm:text-xs text-white pt-1">Advance</h4>
                    <p className="text-[10px] text-slate-300 leading-tight">(Work Start)</p>
                  </div>

                  {/* 40% Progress */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 sm:p-4 border border-white/15 text-center space-y-1">
                    <span className="px-2 py-0.5 rounded-full bg-[#1E9BF0] text-white font-black text-xs sm:text-base font-mono inline-block shadow-md">
                      40%
                    </span>
                    <h4 className="font-black text-[11px] sm:text-xs text-white pt-1">During Work</h4>
                    <p className="text-[10px] text-slate-300 leading-tight">(In Progress)</p>
                  </div>

                  {/* 30% Completion */}
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2.5 sm:p-4 border border-white/15 text-center space-y-1">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-black text-xs sm:text-base font-mono inline-block shadow-md">
                      30%
                    </span>
                    <h4 className="font-black text-[11px] sm:text-xs text-white pt-1">After</h4>
                    <p className="text-[10px] text-slate-300 leading-tight">(Completion)</p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                  Transparent milestone payments protect both parties and ensure verified technical stage-gates before each release.
                </p>
              </div>

              {/* Why Choose Us & Operational Hub */}
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-black text-slate-900">Why Choose Us?</h3>
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                    Guaranteed Standards
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-800">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Quality Work</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Experienced Team</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>On Time Delivery</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#0B1F5C] shrink-0" />
                    <span>Best Rate</span>
                  </div>
                </div>

                {/* Registered Operational Base Banner */}
                <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-[#0B1F5C] text-white space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-sky-300 font-bold flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-sky-400" />
                      <span>Ghaziabad City, Masuri</span>
                    </span>
                    <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-md font-mono">Hub &amp; Workshop</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-snug">
                    Operating base servicing Ghaziabad, Masuri, Noida, Greater Noida and all Delhi NCR sectors with verified field teams.
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href="tel:8800984286"
                      className="flex-1 py-2 rounded-xl bg-white text-[#0B1F5C] font-bold text-xs text-center hover:bg-slate-100 transition-colors"
                    >
                      Call 8800984286
                    </a>
                    <a
                      href={getWhatsAppEnquiryUrl({
                        section: 'Contractor Hub & Workshop Banner',
                        department: 'Civil & Plumbing Contractor',
                        serviceName: 'Ghaziabad, Masuri, Noida & Greater Noida Contracting Enquiry',
                        location: 'Ghaziabad City, Masuri, Noida, Greater Noida & Delhi NCR',
                        details: 'Operating base & workshop with verified field teams. Payment Milestones: 30% Advance, 40% During Work, 30% Completion.'
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 rounded-xl bg-[#1E9BF0] text-white font-bold text-xs text-center hover:bg-[#1880c7] transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>

                {/* View Official Flyer Button */}
                <button
                  onClick={() => setTemplateModalOpen(true)}
                  className="w-full py-2.5 rounded-xl border border-slate-300 hover:border-[#1E9BF0] text-slate-700 hover:text-[#1E9BF0] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-sky-500" />
                  <span>View Official Contractor Rate Template Flyer</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Value Ribbon (From Flyer) */}
          <div className="bg-[#0B1F5C] text-white rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-around gap-4 text-center text-xs sm:text-sm font-bold border border-blue-900 shadow-md">
            <span className="text-amber-300 flex items-center gap-1.5">
              ⭐ Professional Service
            </span>
            <span className="hidden sm:inline text-white/30">•</span>
            <span className="text-sky-300 flex items-center gap-1.5">
              🤝 Transparent Deal
            </span>
            <span className="hidden sm:inline text-white/30">•</span>
            <span className="text-emerald-300 flex items-center gap-1.5">
              🛡️ Long Lasting Work
            </span>
          </div>
        </div>

        {/* Modal for Official Flyer Preview */}
        {templateModalOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setTemplateModalOpen(false)}
          >
            <div
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20 p-4 sm:p-6 space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#1E9BF0]" />
                  <h3 className="font-black text-base sm:text-lg text-slate-900">
                    Official M A Enterprises Contractor Template &amp; Rate List
                  </h3>
                </div>
                <button
                  onClick={() => setTemplateModalOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full h-[60vh] max-h-[600px] rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
                <Image
                  src="/assets/ma-enterprises-contractor-template.jpg"
                  alt="Official M A Enterprises Contractor Template"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-600">
                <span>Plumbing &amp; Civil Contractor • Ghaziabad City, Masuri</span>
                <div className="flex items-center gap-3">
                  <a
                    href="tel:8800984286"
                    className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-800 hover:bg-slate-200"
                  >
                    Call: 8800984286
                  </a>
                  <a
                    href={getWhatsAppEnquiryUrl({
                      section: 'Official Contractor Rate Template Flyer',
                      department: 'Civil & Plumbing Contractor',
                      serviceName: 'Contractor Rate List & Turnkey Project Enquiry',
                      location: 'Ghaziabad City (Masuri), Noida, Greater Noida & Delhi NCR',
                      details: 'Enquiry from the Official Contractor Template & Rate List Flyer (30%-40%-30% payment milestones).'
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-[#1E9BF0] font-bold text-white hover:bg-[#1880c7]"
                  >
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 5. WORK PROCESS: OUR PROVEN 4-STEP PROCESS */}
      <section className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1F5C] text-white text-xs font-bold">
              <Layers className="w-3.5 h-3.5 text-sky-400" />
              <span>CLEAR WORK PROCESS</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Our 4-Step Engineering Process
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              From preliminary inspection to pressure-tested handover, our standard procedure guarantees technical safety, zero hidden charges, and total transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1E9BF0] flex items-center justify-center font-black text-lg border border-blue-100">
                01
              </div>
              <h3 className="font-bold text-base text-slate-900">
                Select Service or Book Visit
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Choose from our 54+ published 2026 price list services or request an on-site inspection visit (Normal ₹1,000 / Plumbing ₹1,500 / Leakage ₹2,000) via WhatsApp or phone.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative space-y-3">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-black text-lg border border-sky-100">
                02
              </div>
              <h3 className="font-bold text-base text-slate-900">
                Site Diagnostics &amp; BOQ
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                A certified technician visits your property, evaluates pipeline pressure and drainage gradients, explains the technical scope, and provides an itemized estimate before work begins.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-black text-lg border border-amber-100">
                03
              </div>
              <h3 className="font-bold text-base text-slate-900">
                Execution &amp; Pressure Testing
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Work is performed strictly using certified materials and NBC guidelines. All CPVC pipelines undergo hydrostatic pressure testing and sewer chambers are sealed properly.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-lg border border-emerald-100">
                04
              </div>
              <h3 className="font-bold text-base text-slate-900">
                Quality Handover &amp; Support
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Customer conducts joint testing of fixtures or circuits. Final billing follows the agreed scope rates with our workmanship and anti-leakage assurance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MASTER 2026 PRICE LIST RATE CARD (ALL 77 ITEMS WITH CARDS & IMAGES) */}
      <section id="rate-card" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B1F5C] text-white text-xs font-bold shadow-xs">
              <FileText className="w-3.5 h-3.5 text-sky-400" />
              <span>OFFICIAL 2026 CUSTOMER PRICE LIST</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Standardized 2026 Rate Card
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Browse all {all77Services.length} plumbing and civil services. Every card features authentic service photography, transparent starting rates, and instant 1-click booking.
            </p>
          </div>

          {/* Interactive Controls Bar */}
          <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 space-y-4">
            {/* Top Row: Department Filter Tabs, Search & View Switcher */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              {/* Department Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                <button
                  onClick={() => {
                    setActiveTab('all');
                    setSelectedCategory('all');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === 'all'
                      ? 'bg-[#0B1F5C] text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>All ({all77Services.length} Items)</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab('plumbing');
                    setSelectedCategory('all');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    activeTab === 'plumbing'
                      ? 'bg-[#1E9BF0] text-white shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Wrench className="w-3.5 h-3.5 text-sky-300" />
                  <span>Plumbing &amp; Civil ({all77Services.length} Items)</span>
                </button>
              </div>

              {/* Search & View Mode Switcher */}
              <div className="flex items-center gap-3 w-full lg:w-auto">
                {/* Search Box */}
                <div className="relative flex-1 lg:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Search any service, pipe, tap, chamber..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-9 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-[#1E9BF0] bg-slate-50 focus:bg-white transition-colors"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 p-0.5"
                      title="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Grid / Table View Switcher */}
                <div className="flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200 shrink-0">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-white text-[#0B1F5C] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title="Cards Grid View"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Cards</span>
                  </button>
                  <button
                    onClick={() => setViewMode('table')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      viewMode === 'table'
                        ? 'bg-white text-[#0B1F5C] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                    title="Compact Table View"
                  >
                    <List className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Table</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Row: Subcategory Filter Chips */}
            <div className="pt-3 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
                Category:
              </span>
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#0B1F5C] text-white font-bold'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                All Categories
              </button>
              {availableCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#1E9BF0] text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Showing <strong className="text-slate-900">{filteredRates.length}</strong> standardized services
              {activeTab !== 'all' && ` in ${activeTab.toUpperCase()}`}
              {selectedCategory !== 'all' && ` • ${selectedCategory}`}
              {searchQuery && ` matching "${searchQuery}"`}
            </span>
            {(selectedCategory !== 'all' || searchQuery || activeTab !== 'all') && (
              <button
                onClick={() => {
                  setActiveTab('all');
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="text-[#1E9BF0] hover:underline font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset all filters</span>
              </button>
            )}
          </div>

          {/* 6A. CARDS GRID VIEW (DEFAULT) */}
          {viewMode === 'grid' && (
            <>
              {filteredRates.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredRates.map((svc) => (
                    <div
                      key={svc.id}
                      className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-[#1E9BF0]/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        {/* Top Photographic Image with Badges */}
                        <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
                          {svc.image ? (
                            <>
                              <Image
                                src={svc.image}
                                alt=""
                                aria-hidden="true"
                                fill
                                className="object-cover blur-md scale-110 opacity-55"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                              />
                              <Image
                                src={svc.image}
                                alt={svc.name}
                                fill
                                className="relative z-10 object-contain group-hover:scale-105 transition-transform duration-500"
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                              />
                            </>
                          ) : (
                            <div className="w-full h-full bg-[#0B1F5C] flex items-center justify-center text-white">
                              <Wrench className="w-8 h-8 opacity-40" />
                            </div>
                          )}

                          {/* Top Badges Overlay */}
                          <div className="absolute inset-0 z-20 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30" />

                          <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold backdrop-blur-md shadow-xs ${
                                svc.serviceType === 'plumbing'
                                  ? 'bg-[#0B1F5C]/90 text-sky-300 border border-sky-400/40'
                                  : 'bg-amber-950/90 text-amber-300 border border-amber-400/40'
                              }`}
                            >
                              {svc.serviceType === 'plumbing' ? (
                                <Wrench className="w-3 h-3 text-sky-400" />
                              ) : (
                                <Wrench className="w-3 h-3 text-amber-400" />
                              )}
                              <span className="truncate max-w-[140px]">{svc.category}</span>
                            </span>

                            <span className="px-2.5 py-1 rounded-full bg-white text-[#0B1F5C] font-mono font-black text-xs shadow-md border border-white shrink-0">
                              {svc.priceFormatted}
                            </span>
                          </div>

                          {/* Unit Indicator Pill (Bottom Right of Image) */}
                          <div className="absolute bottom-2.5 right-3 z-20">
                            <span className="text-[11px] font-semibold text-white/95 bg-black/60 px-2 py-0.5 rounded-md backdrop-blur-xs">
                              {svc.unit}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 sm:p-5 space-y-2">
                          <h3 className="font-bold text-base text-slate-900 group-hover:text-[#1E9BF0] transition-colors leading-snug">
                            {svc.name}
                          </h3>
                          {svc.description && (
                            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                              {svc.description}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Card Footer: Standard Rate & Actions */}
                      <div className="p-4 sm:p-5 pt-0">
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
                              Starting Rate
                            </span>
                            <span className="text-base sm:text-lg font-black text-[#0B1F5C] font-mono leading-none">
                              {svc.priceFormatted}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <a
                              href="tel:8800984286"
                              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                              title="Call 8800984286"
                              aria-label={`Call about ${svc.name}`}
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>

                            <a
                              href={getWhatsAppEnquiryUrl({
                                section: 'Official 2026 Standardized Rate Card',
                                department: svc.serviceType === 'plumbing' ? 'Plumbing' : 'Civil & Plumbing',
                                category: svc.category,
                                serviceName: svc.name,
                                price: svc.priceFormatted,
                                unit: svc.unit,
                                details: svc.description
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs shadow-xs hover:shadow-md transition-all"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>Book</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                    <Search className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">No services match your filters</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    Try searching with another keyword or reset the category filters to browse all {all77Services.length} plumbing and civil items.
                  </p>
                  <button
                    onClick={() => {
                      setActiveTab('all');
                      setSelectedCategory('all');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 rounded-xl bg-[#0B1F5C] text-white font-bold text-xs hover:bg-[#1E9BF0] transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </>
          )}

          {/* 6B. COMPACT TABLE VIEW (TOGGLEABLE) */}
          {viewMode === 'table' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#0B1F5C] text-white uppercase text-[11px] tracking-wider font-semibold">
                    <tr>
                      <th className="py-3.5 px-3 sm:px-4 hidden sm:table-cell">#</th>
                      <th className="py-3.5 px-3 sm:px-4">Service &amp; Photo</th>
                      <th className="py-3.5 px-3 sm:px-4 hidden md:table-cell">Category</th>
                      <th className="py-3.5 px-3 sm:px-4">Starting Price</th>
                      <th className="py-3.5 px-3 sm:px-4 text-right">Instant Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredRates.map((svc, idx) => (
                      <tr key={svc.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3 px-3 sm:px-4 font-mono text-slate-400 hidden sm:table-cell">{idx + 1}</td>
                        <td className="py-3 px-3 sm:px-4">
                          <div className="flex items-center gap-2.5 sm:gap-3">
                            {svc.image && (
                              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden shrink-0 border border-slate-200 bg-slate-100 shadow-xs">
                                <Image
                                  src={svc.image}
                                  alt={svc.name}
                                  fill
                                  className="object-cover"
                                  sizes="56px"
                                />
                              </div>
                            )}
                            <div>
                              <span className="font-bold text-slate-900 block">{svc.name}</span>
                              {svc.description && (
                                <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                  {svc.description}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-3 sm:px-4 hidden md:table-cell">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold ${
                              svc.serviceType === 'plumbing'
                                ? 'bg-sky-50 text-sky-700 border border-sky-100'
                                : 'bg-amber-50 text-amber-800 border border-amber-100'
                            }`}
                          >
                            {svc.category}
                          </span>
                        </td>
                        <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                          <span className="font-mono font-bold text-[#0B1F5C] text-sm block sm:inline">
                            {svc.priceFormatted}
                          </span>{' '}
                          <span className="text-[10px] text-slate-400">({svc.unit})</span>
                        </td>
                        <td className="py-3 px-3 sm:px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            <a
                              href="tel:8800984286"
                              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                              title="Call 8800984286"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href={getWhatsAppEnquiryUrl({
                                section: 'Official 2026 Standardized Rate Card (Table)',
                                department: svc.serviceType === 'plumbing' ? 'Plumbing' : 'Civil & Plumbing',
                                category: svc.category,
                                serviceName: svc.name,
                                price: svc.priceFormatted,
                                unit: svc.unit,
                                details: svc.description
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-[11px] transition-colors shadow-xs"
                            >
                              <MessageCircle className="w-3 h-3" />
                              <span>Book</span>
                            </a>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2">
                <span>Showing {filteredRates.length} of {all77Services.length} items</span>
                <span>All prices customer-facing starting rates; materials charged separately.</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. VISIT & INSPECTION CHARGES SECTION (8 ITEMS WITH IMAGES) */}
      <section id="visit-charges" className="max-w-7xl mx-auto px-4 py-16 sm:py-20 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#0B1F5C] text-xs font-bold">
            <Clock className="w-3.5 h-3.5 text-[#1E9BF0]" />
            <span>TRANSPARENT CALLOUT FEES</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
            Visit &amp; Inspection Charges
          </h2>
          <p className="text-sm text-slate-600">
            Standardized visit fees for residential and commercial diagnosis across Delhi NCR. Every visit includes professional technical inspection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visitAndInspectionCharges.map((visit) => (
            <div
              key={visit.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-[#1E9BF0]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Photographic Image */}
                {visit.image && (
                  <div className="relative aspect-video w-full bg-slate-950 overflow-hidden">
                    <Image
                      src={visit.image}
                      alt=""
                      aria-hidden="true"
                      fill
                      className="object-cover blur-md scale-110 opacity-55"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <Image
                      src={visit.image}
                      alt={visit.title}
                      fill
                      className="relative z-10 object-contain group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 z-20 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
                      {visit.badge && (
                        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#0B1F5C]/90 text-sky-300 backdrop-blur-xs border border-sky-400/30">
                          {visit.badge}
                        </span>
                      )}
                      <span className="text-sm font-black font-mono px-2.5 py-1 rounded-full bg-white text-[#0B1F5C] shadow-md">
                        {visit.price}
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-base text-slate-900 group-hover:text-[#1E9BF0] transition-colors">
                    {visit.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {visit.description}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                {visit.notes && (
                  <div className="mb-3 text-[11px] font-medium text-amber-700 bg-amber-50 p-2.5 rounded-lg border border-amber-100">
                    {visit.notes}
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                  <a
                    href="tel:8800984286"
                    className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                    title="Call 8800984286"
                  >
                    <Phone className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={getWhatsAppEnquiryUrl({
                      section: 'Visit & Inspection Charges',
                      department: visit.badge || 'Site Inspection',
                      category: visit.badge,
                      serviceName: visit.title,
                      price: visit.price,
                      details: visit.notes ? `${visit.description} (${visit.notes})` : visit.description
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Book Visit</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on Emergency, Outstation & Inspection Separate Fee Policy */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-slate-800 text-xs space-y-3">
          <div className="font-bold text-amber-900 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>Important Terms on Visits, Inspections &amp; Quotations</span>
          </div>
          <p>
            <strong>Separate Inspection Charge Policy:</strong> Site inspection charges are independent assessment fees covering professional engineer travel, physical assessment, and diagnostic testing. <strong>Site inspection charges remain separate from work charges and are not automatically deducted from the final repair bill.</strong>
          </p>
          <p>
            <strong>Emergency Breakdown Visit (₹3,000):</strong> This is a paid priority emergency dispatch for urgent water pipe bursts or severe plumbing failures. It does not imply 24/7 round-the-clock availability or a 30-minute arrival guarantee; dispatch depends on technician availability.
          </p>
          <p>
            <strong>Outstation Visit:</strong> Starting from ₹5,000 based on travel distance and duration outside standard Noida, Greater Noida, Ghaziabad, and Delhi NCR zones.
          </p>
        </div>
      </section>

      {/* 8. WHY CHOOSE MA ENTERPRISES */}
      <section className="bg-white py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0B1F5C] text-xs font-bold border border-blue-100">
              <ShieldCheck className="w-4 h-4 text-[#1E9BF0]" />
              <span>THE MA ENTERPRISES STANDARD</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Why Homeowners &amp; Businesses Trust Us
            </h2>
            <p className="text-sm text-slate-600">
              Honest pricing, certified standards, and zero guesswork. Here is what sets our plumbing and civil services apart.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0B1F5C] flex items-center justify-center font-bold">
                <FileText className="w-6 h-6 text-[#1E9BF0]" />
              </div>
              <h3 className="font-bold text-base text-slate-900">Standardized 2026 Price List</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every one of our {all77Services.length} plumbing and civil services has fixed starting rates. You get an itemized scope quotation before work starts with no surprise billing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-bold text-base text-slate-900">Pressure-Tested Engineering</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                All CPVC water supply pipelines undergo hydrostatic pressure testing before concealment, ensuring zero-leak performance and long-term durability.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <MapPin className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-bold text-base text-slate-900">Local Delhi NCR Presence</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Headquartered in Begampur (Greater Noida) with operational presence in Masuri (Ghaziabad). Rapid response across Noida, Greater Noida, Ghaziabad, and Delhi NCR.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0B1F5C] flex items-center justify-center font-bold">
                <Clock className="w-6 h-6 text-[#1E9BF0]" />
              </div>
              <h3 className="font-bold text-base text-slate-900">Separate Diagnostic Clarity</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Site inspection fees are clearly defined callout fees. This guarantees complete accounting transparency between preliminary diagnosis and actual material/labour bills.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. SERVICE AREAS SECTION */}
      <section className="bg-[#0B1F5C] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-bold border border-white/15">
              SERVICE COVERAGE
            </span>
            <h2 className="text-3xl font-black">Serving the Delhi NCR Corridor</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Prompt response and certified technicians across 4 key regional zones.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {locationsData.map((loc) => (
              <div
                key={loc.slug}
                className="bg-white/10 rounded-2xl p-6 border border-white/15 space-y-3"
              >
                <div className="flex items-center gap-2 text-sky-400">
                  <MapPin className="w-5 h-5" />
                  <h3 className="font-bold text-lg text-white">{loc.city}</h3>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {loc.featuredAreas.slice(0, 3).join(', ')} &amp; surrounding areas.
                </p>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-sky-300 hover:text-white pt-2"
                >
                  <span>Explore {loc.city} Coverage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. LOCAL SEO & AEO FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-5xl mx-auto px-4 pt-16 pb-4">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-[#0B1F5C] text-xs font-bold border border-blue-100">
            LOCAL PLUMBING &amp; CIVIL FAQs
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Frequently Asked Questions Across Delhi NCR
          </h2>
        </div>
        <div className="space-y-3">
          {localFaqs.map((faq) => (
            <div key={faq.q} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-1.5">
              <h3 className="font-bold text-sm sm:text-base text-slate-900">{faq.q}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. ENQUIRY & QUOTE FORM */}
      <section id="quote-form" className="max-w-5xl mx-auto px-4 py-12 sm:py-16">
        <EnquiryForm />
      </section>
    </div>
  );
}
