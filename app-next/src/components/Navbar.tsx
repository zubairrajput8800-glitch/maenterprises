'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { companyConfig } from '../data/companyConfig';
import { locationsData } from '../data/locationsData';
import { getWhatsAppEnquiryUrl } from '../lib/whatsapp';
import BrandLogo from './BrandLogo';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  Wrench,
  Zap,
  MapPin,
  Clock,
  ShieldCheck,
  FileText,
  Award
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locationsDropdownOpen, setLocationsDropdownOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutsideInteraction = (event: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
        setLocationsDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setLocationsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideInteraction);
    document.addEventListener('touchstart', handleOutsideInteraction, { passive: true });
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideInteraction);
      document.removeEventListener('touchstart', handleOutsideInteraction);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 shadow-lg">
      {/* Top Notification & Service Area Banner */}
      <div className="bg-[#07153D] text-white text-[11px] sm:text-xs py-1.5 px-3 sm:px-4 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-slate-300">
          <div className="flex items-center gap-3 sm:gap-4">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Emergency Visits (Paid)</span>
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-300">
              <Clock className="w-3 h-3 text-sky-400" />
              <span>{companyConfig.hours.operating}</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1 text-sky-300">
              <MapPin className="w-3 h-3 text-sky-400" />
              <span>Serving Noida, Gr. Noida, Ghaziabad (Masuri) &amp; Delhi NCR</span>
            </span>
            <span className="hidden md:inline-block text-slate-600">|</span>
            <a
              href={getWhatsAppEnquiryUrl({
                section: 'Top Helpline Bar',
                department: 'Plumbing & Civil',
                serviceName: 'Instant Helpline & Site Visit Dispatch',
                location: 'Noida, Greater Noida, Ghaziabad (Masuri) & Delhi NCR',
                details: 'Paid emergency breakdown visits & scheduled site inspections available (8 AM – 9 PM).',
                customRequirement: 'Please share technician availability and earliest visit slot.'
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3 h-3 shrink-0" />
              <span className="sm:hidden">8800984286</span>
              <span className="hidden sm:inline">WhatsApp Us: 8800984286</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200 text-[#0B1F5C]">
      <nav className="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo - Transparent User Logo */}
        <Link
          href="/"
          onClick={() => {
            setMobileMenuOpen(false);
            setLocationsDropdownOpen(false);
          }}
          className="flex items-center group shrink-0 py-0.5 max-w-[205px] sm:max-w-[245px] md:max-w-none"
          aria-label="M A ENTERPRISES Home"
        >
          <div className="relative flex items-center group-hover:scale-[1.02] transition-transform duration-300">
            <Image
              src="/assets/ma-enterprises-header-logo-clean.png"
              alt="MA Enterprises - Plumbing & Construction"
              width={872}
              height={121}
              priority
              className="h-7 sm:h-9 md:h-11 lg:h-12 w-auto object-contain brightness-105 contrast-105"
            />
          </div>
        </Link>

        {/* Desktop Menu Links */}
        <div className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-xs xl:text-sm font-semibold">
          <Link
            href="/"
            className="text-slate-700 hover:text-[#0B1F5C] transition-colors"
          >
            Home
          </Link>

          <Link
            href="/plumbing"
            className="flex items-center gap-1.5 text-slate-700 hover:text-[#1E9BF0] transition-colors"
          >
            <Wrench className="w-4 h-4 text-[#1E9BF0]" />
            <span>Plumbing (48 Items)</span>
          </Link>

          <Link
            href="/#contractor-showcase"
            className="flex items-center gap-1.5 text-slate-700 hover:text-amber-600 transition-colors"
          >
            <Award className="w-4 h-4 text-amber-500" />
            <span>Contractor Rates</span>
          </Link>

          <Link
            href="/#rate-card"
            className="flex items-center gap-1.5 text-slate-700 hover:text-[#1E9BF0] transition-colors"
          >
            <FileText className="w-4 h-4 text-[#1E9BF0]" />
            <span>2026 Price List</span>
          </Link>

          <Link
            href="/#visit-charges"
            className="text-slate-700 hover:text-[#0B1F5C] transition-colors"
          >
            Visit Charges
          </Link>

          {/* Locations Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLocationsDropdownOpen(!locationsDropdownOpen)}
              onMouseEnter={() => setLocationsDropdownOpen(true)}
              className="flex items-center gap-1 text-slate-700 hover:text-[#0B1F5C] transition-colors py-1 cursor-pointer"
            >
              <span>Areas</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {locationsDropdownOpen && (
              <div
                onMouseLeave={() => setLocationsDropdownOpen(false)}
                className="absolute top-full left-0 mt-2 w-56 rounded-xl bg-white border border-slate-200 p-2 shadow-2xl z-50"
              >
                {locationsData.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    onClick={() => setLocationsDropdownOpen(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-xs text-slate-700 hover:bg-blue-50 hover:text-[#0B1F5C] transition-colors"
                  >
                    <span>{loc.city}</span>
                    <span className="text-[10px] text-[#1E9BF0] font-semibold">
                      {loc.region}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/gallery"
            className="text-slate-700 hover:text-[#0B1F5C] transition-colors"
          >
            Showcase
          </Link>

          <Link
            href="/about"
            className="text-slate-700 hover:text-[#0B1F5C] transition-colors"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-slate-700 hover:text-[#0B1F5C] transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Call & WhatsApp Action Buttons */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href="tel:8800984286"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0B1F5C]/5 hover:bg-[#0B1F5C]/10 text-[#0B1F5C] font-bold text-xs border border-[#0B1F5C]/20 transition-all hover:scale-105"
          >
            <Phone className="w-3.5 h-3.5 text-[#1E9BF0]" />
            <span>8800984286</span>
          </a>

          <a
            href={getWhatsAppEnquiryUrl({
              section: 'Header Quick Connect',
              department: 'Plumbing & Civil',
              serviceName: 'General Consultation & 2026 Rate Enquiry',
              location: 'Noida, Greater Noida, Ghaziabad & Delhi NCR',
              details: '48 Plumbing Services, Civil & Sewer Pipeline Contracting, and Transparent 2026 Price List.'
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs shadow-md shadow-sky-500/20 transition-all hover:scale-105"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-slate-100 text-[#0B1F5C] hover:bg-slate-200 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#07153D] border-b border-blue-900/80 px-4 py-5 space-y-4 max-h-[calc(100vh-96px)] overflow-y-auto">
          <div className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C] hover:text-white"
            >
              Home
            </Link>

            <Link
              href="/plumbing"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-sky-300 hover:bg-[#0B1F5C]"
            >
              <Wrench className="w-4 h-4 text-sky-400" />
              <span>Plumbing Services (48 Items)</span>
            </Link>

            <Link
              href="/#contractor-showcase"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-amber-300 hover:bg-[#0B1F5C]"
            >
              <Award className="w-4 h-4 text-amber-400" />
              <span>Civil &amp; Contractor Rates</span>
            </Link>

            <Link
              href="/#rate-card"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>2026 Customer Price List</span>
            </Link>

            <Link
              href="/#visit-charges"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              Visit &amp; Inspection Charges (8 Types)
            </Link>

            <Link
              href="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              Work Showcase &amp; Standards
            </Link>

            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              About Us
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-[#0B1F5C]"
            >
              Contact
            </Link>

            <div className="pt-2 border-t border-blue-900/60">
              <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-400">
                Service Areas
              </div>
              <div className="grid grid-cols-2 gap-1.5 px-1 pt-1">
                {locationsData.map((loc) => (
                  <Link
                    key={loc.slug}
                    href={`/locations/${loc.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-2.5 py-2 rounded-lg text-xs font-medium text-slate-200 bg-white/5 hover:bg-[#0B1F5C] hover:text-white flex items-center gap-1.5"
                  >
                    <MapPin className="w-3 h-3 text-sky-400 shrink-0" />
                    <span className="truncate">{loc.city}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-blue-900/60 flex flex-col gap-2.5">
            <a
              href="tel:8800984286"
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/10 text-white font-bold text-sm"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call: 8800984286</span>
            </a>

            <a
              href={getWhatsAppEnquiryUrl({
                section: 'Mobile Navigation Drawer',
                department: 'Plumbing & Civil',
                serviceName: 'Mobile Quick Booking & Estimate',
                location: 'Noida, Greater Noida, Ghaziabad & Delhi NCR',
                details: '48 Plumbing Services, Civil Contracting, Visit & Inspection Charges (2026 Price List).'
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#1E9BF0] text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: 8800984286</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
