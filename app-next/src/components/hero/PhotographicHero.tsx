'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { companyConfig } from '../../data/companyConfig';
import { getWhatsAppEnquiryUrl } from '../../lib/whatsapp';
import {
  Phone,
  MessageCircle,
  Wrench,
  Zap,
  MapPin,
  Clock,
  ShieldCheck,
  CheckCircle2,
  FileText
} from 'lucide-react';

export default function PhotographicHero() {
  return (
    <section className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[680px] flex items-center bg-[#071333] text-white overflow-hidden border-b border-blue-900/60">
      {/* 1. High-Definition Full-Width Background Image */}
      <div className="absolute inset-0 z-0 w-full">
        <Image
          src="/assets/hero-plumbing-fullwidth-hd.jpg"
          alt="Professional Plumbing & Sanitary Ware Services by MA Enterprises"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80 sm:opacity-85 w-full h-full"
        />
        {/* Navy & Blue Brand Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F5C]/95 via-[#0B1F5C]/80 to-[#0B1F5C]/60 sm:from-[#0B1F5C]/92 sm:via-[#0B1F5C]/65 sm:to-[#0B1F5C]/25 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061233]/85 via-transparent to-[#0B1F5C]/45 z-10" />
      </div>

      {/* 2. Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 py-10 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
        <div className="lg:col-span-8 space-y-5 sm:space-y-6">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-sky-300 text-xs font-bold tracking-wide backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="uppercase tracking-wider text-[10px] sm:text-[11px]">
              CERTIFIED PLUMBING &amp; CIVIL SERVICES • DELHI NCR
            </span>
          </div>

          {/* Primary Hero H1 Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12]">
            Expert Plumbing &amp; Civil Solutions Across{' '}
            <span className="text-[#1E9BF0]">
              Delhi NCR
            </span>
          </h1>

          {/* Hero Subtitle */}
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal drop-shadow-sm">
            Noida, Greater Noida, Ghaziabad &amp; Delhi NCR. Transparent customer price lists for 2026, certified technicians, pressure-tested piping, sewer &amp; drain lines, and complete flat packages.
          </p>

          {/* Key Quick Badges */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-200 pt-1">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>48 Plumbing Services</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Civil &amp; Sewer Works</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Site Visits from ₹1,000</span>
            </span>
          </div>

          {/* Primary Call-to-Actions */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5 pt-2">
            <a
              href={getWhatsAppEnquiryUrl({
                section: 'Hero Banner',
                department: 'Plumbing & Civil',
                serviceName: 'General Site Consultation & Estimate',
                location: 'Noida, Greater Noida, Ghaziabad & Delhi NCR',
                details: '48 Plumbing Services, Civil & Sewer Works, Pressure-Tested Piping & Complete Flat Packages (Site visits from ₹1,000).'
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-sm shadow-xl shadow-sky-500/25 transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Get WhatsApp Quote</span>
            </a>

            <a
              href="tel:8800984286"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/25 backdrop-blur-md transition-all hover:scale-105"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call: 8800984286</span>
            </a>

            <Link
              href="#rate-card"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-4 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-slate-200 hover:text-white font-semibold text-sm border border-slate-700 transition-colors"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>View 2026 Price List</span>
            </Link>
          </div>
        </div>

        {/* Quick Vertical Switcher Card */}
        <div className="lg:col-span-4 space-y-4">
          <Link
            href="/plumbing"
            className="block p-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md transition-all hover:scale-[1.02] group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-sky-500/20 text-sky-300">
                  <Wrench className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white group-hover:text-sky-300 transition-colors">
                    Plumbing Services
                  </h3>
                  <p className="text-xs text-slate-300">48 Services from 2026 Price List</p>
                </div>
              </div>
              <span className="text-xs font-mono text-sky-300 font-bold bg-sky-500/20 px-2 py-1 rounded">
                48 Services
              </span>
            </div>
          </Link>

          <Link
            href="/#contractor-showcase"
            className="block p-5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md transition-all hover:scale-[1.02] group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-amber-500/20 text-amber-300">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white group-hover:text-amber-300 transition-colors">
                    Civil &amp; Pipeline Works
                  </h3>
                  <p className="text-xs text-slate-300">Sewer, Drain, Chambers &amp; Water Lines</p>
                </div>
              </div>
              <span className="text-xs font-mono text-amber-300 font-bold bg-amber-500/20 px-2 py-1 rounded">
                2026 Rates
              </span>
            </div>
          </Link>

          {/* Emergency Notice Card */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs space-y-1">
            <div className="font-bold text-amber-300 flex items-center gap-1.5">
              <span>Emergency Breakdown Visits</span>
            </div>
            <p className="text-[11px] text-amber-100/80">
              ₹3,000 paid emergency visit fee for critical water pipe burst or severe plumbing breakdown dispatch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
