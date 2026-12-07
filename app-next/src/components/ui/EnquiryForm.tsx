'use client';

import React, { useState } from 'react';
import { companyConfig } from '../../data/companyConfig';
import { visitAndInspectionCharges } from '../../data/rateCard2026';
import { getWhatsAppEnquiryUrl, OFFICIAL_PHONE, CALLING_LINK } from '../../lib/whatsapp';
import {
  Send,
  MessageCircle,
  Phone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Wrench,
  Zap,
  CreditCard,
  Banknote,
  QrCode,
  UserCheck
} from 'lucide-react';

interface EnquiryFormProps {
  defaultService?: string;
  defaultLocation?: string;
  compact?: boolean;
}

export default function EnquiryForm({
  defaultService = '',
  defaultLocation = '',
  compact = false
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(defaultService || 'Plumbing & Sanitary Solutions');
  const [visitType, setVisitType] = useState('visit-plumbing');
  const [location, setLocation] = useState(defaultLocation || 'Noida');
  const [customSector, setCustomSector] = useState('');
  const [paymentPreference, setPaymentPreference] = useState<'cash' | 'upi' | 'online'>('upi');
  const [scopeDetails, setScopeDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedVisitObj = visitAndInspectionCharges.find((v) => v.id === visitType) || visitAndInspectionCharges[0];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Please enter your full name.';
    }

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (!cleanPhone) {
      newErrors.phone = 'Please enter your 10-digit mobile number.';
    } else if (cleanPhone.length < 10) {
      newErrors.phone = 'Mobile number must be at least 10 digits.';
    }

    if (!service) {
      newErrors.service = 'Please select a service category.';
    }

    if (!location) {
      newErrors.location = 'Please select your Delhi NCR location.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const fullLocation = customSector.trim()
      ? `${location} (${customSector.trim()})`
      : location;

    const paymentLabel =
      paymentPreference === 'cash'
        ? 'Cash on Site (Pay technician upon inspection)'
        : paymentPreference === 'upi'
        ? 'UPI on Site (GPay / PhonePe / Paytm)'
        : 'Online Payment (Bank Transfer / Planned Gateway)';

    const department = service.toLowerCase().includes('civil') ? 'Civil & Plumbing' : 'Plumbing';
    const requirement = [
      `Selected Visit Type: ${selectedVisitObj.title}`,
      `Payment Preference: ${paymentLabel}`,
      scopeDetails.trim() ? `Work Scope: ${scopeDetails.trim()}` : null,
      `Note: I understand that site inspection charges are separate from actual work charges.`
    ].filter(Boolean).join('\n');

    const whatsappUrl = getWhatsAppEnquiryUrl({
      section: 'Website Quote & Booking Form',
      department,
      serviceName: `${service} - ${selectedVisitObj.title}`,
      price: selectedVisitObj.price,
      location: fullLocation,
      customRequirement: requirement
    });

    // Safely store lead in browser localStorage as a non-volatile fallback
    try {
      if (typeof window !== 'undefined') {
        const leadRecord = {
          name: name.trim(),
          phone: cleanPhone,
          service,
          visitType: selectedVisitObj.title,
          visitPrice: selectedVisitObj.price,
          location: fullLocation,
          paymentPreference,
          scope: scopeDetails.trim(),
          timestamp: new Date().toISOString()
        };
        const existingLeads = JSON.parse(localStorage.getItem('ma_leads') || '[]');
        existingLeads.unshift(leadRecord);
        localStorage.setItem('ma_leads', JSON.stringify(existingLeads.slice(0, 30)));
      }
    } catch {
      // LocalStorage access silent fallback
    }

    // Direct handoff to official WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  return (
    <div className={`bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-10'}`}>
      {/* Header */}
      <div className="space-y-2.5 border-b border-slate-100 pb-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#0B1F5C] text-xs font-bold border border-blue-100">
            <UserCheck className="w-3.5 h-3.5 text-[#1E9BF0]" />
            <span>Guest Booking (No Account Required)</span>
          </span>
          <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Response within operating hours (8 AM – 8 PM)</span>
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Book On-Site Inspection or Service
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
          Prompt technician dispatch across Noida, Greater Noida, Ghaziabad, and Delhi NCR. Standardized 2026 pricing, genuine engineering standards, and separate diagnostic fees.
        </p>
      </div>

      {isSubmitted ? (
        <div className="p-8 rounded-2xl bg-sky-50 border border-sky-200 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-[#0B1F5C] text-white mx-auto flex items-center justify-center shadow-lg">
            <CheckCircle2 className="w-7 h-7 text-sky-400" />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-black text-lg text-slate-900">Booking Dispatched to WhatsApp</h4>
            <p className="text-xs text-slate-600 max-w-md mx-auto">
              Your inspection request has been formatted and handed off to our official WhatsApp helpline (+91 88009 84286). If WhatsApp did not open automatically, click the button below:
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={companyConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E9BF0] hover:bg-[#1880c7] text-white font-bold text-xs shadow-md transition-all hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Open WhatsApp Chat</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setName('');
                setPhone('');
                setScopeDetails('');
                setCustomSector('');
              }}
              className="text-xs text-slate-600 hover:text-slate-900 underline font-semibold cursor-pointer"
            >
              Submit Another Booking
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* 1. Name & Mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="clientName" className="block text-xs font-bold text-slate-700 mb-1">
                Your Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="clientName"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rajesh Sharma"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                  errors.name
                    ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400'
                    : 'border-slate-300 focus:border-[#1E9BF0] focus:ring-[#1E9BF0]/20'
                }`}
                aria-required="true"
              />
              {errors.name && (
                <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="clientPhone" className="block text-xs font-bold text-slate-700 mb-1">
                Mobile Number (10 Digits) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-400">
                  +91
                </span>
                <input
                  id="clientPhone"
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="88009 84286"
                  className={`w-full pl-12 pr-3.5 py-2.5 rounded-xl border text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.phone
                      ? 'border-rose-400 bg-rose-50/30 focus:ring-rose-400'
                      : 'border-slate-300 focus:border-[#1E9BF0] focus:ring-[#1E9BF0]/20'
                  }`}
                  aria-required="true"
                />
              </div>
              {errors.phone && (
                <p className="text-[11px] text-rose-600 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* 2. Service Category & Visit Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="serviceCategory" className="block text-xs font-bold text-slate-700 mb-1">
                Service Vertical <span className="text-rose-500">*</span>
              </label>
              <select
                id="serviceCategory"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-[#1E9BF0] focus:ring-2 focus:ring-[#1E9BF0]/20 transition-all"
              >
                <option value="Plumbing & Sanitary Solutions">
                  Plumbing &amp; Sanitary Solutions (48 Official Rates)
                </option>
                <option value="Civil & Pipeline Contracting">
                  Civil, Sewer, Drain &amp; Chamber Works
                </option>
                <option value="Complete Flat Plumbing Package">
                  Complete Flat Plumbing Setup (2 / 3 / 4 BHK)
                </option>
              </select>
            </div>

            <div>
              <label htmlFor="visitTypeSelect" className="block text-xs font-bold text-slate-700 mb-1">
                Visit / Inspection Type <span className="text-rose-500">*</span>
              </label>
              <select
                id="visitTypeSelect"
                value={visitType}
                onChange={(e) => setVisitType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-[#1E9BF0] focus:ring-2 focus:ring-[#1E9BF0]/20 transition-all font-medium"
              >
                {visitAndInspectionCharges.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.title} — {v.price}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3. NCR Location & Sector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="clientLocation" className="block text-xs font-bold text-slate-700 mb-1">
                NCR Service Corridor <span className="text-rose-500">*</span>
              </label>
              <select
                id="clientLocation"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white focus:outline-none focus:border-[#1E9BF0] focus:ring-2 focus:ring-[#1E9BF0]/20 transition-all"
              >
                <option value="Noida">Noida (Sectors 1–168 &amp; Expressway)</option>
                <option value="Greater Noida">Greater Noida (West, Pari Chowk, Knowledge Park)</option>
                <option value="Ghaziabad">Ghaziabad (Indirapuram, Vaishali, Raj Nagar Ext.)</option>
                <option value="Delhi NCR">Delhi NCR (East Delhi, South Delhi &amp; Corridors)</option>
              </select>
            </div>

            <div>
              <label htmlFor="clientSector" className="block text-xs font-bold text-slate-700 mb-1">
                Sector / Society / Landmark <span className="text-slate-400 font-normal">(Recommended)</span>
              </label>
              <input
                id="clientSector"
                type="text"
                value={customSector}
                onChange={(e) => setCustomSector(e.target.value)}
                placeholder="e.g. Sector 62, Gaur City 2, or Indirapuram"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E9BF0] focus:ring-2 focus:ring-[#1E9BF0]/20 transition-all"
              />
            </div>
          </div>

          {/* 4. Payment Preference (Planned System) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Preferred Payment Method <span className="text-slate-400 font-normal">(Pay upon inspection)</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setPaymentPreference('upi')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  paymentPreference === 'upi'
                    ? 'border-[#1E9BF0] bg-sky-50 text-[#0B1F5C] shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <QrCode className="w-4 h-4 text-[#1E9BF0]" />
                <span>UPI on Site (GPay/PhonePe)</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentPreference('cash')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  paymentPreference === 'cash'
                    ? 'border-[#1E9BF0] bg-sky-50 text-[#0B1F5C] shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Banknote className="w-4 h-4 text-emerald-600" />
                <span>Cash on Site</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentPreference('online')}
                className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  paymentPreference === 'online'
                    ? 'border-[#1E9BF0] bg-sky-50 text-[#0B1F5C] shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <CreditCard className="w-4 h-4 text-amber-600" />
                <span>Online / Bank Transfer</span>
              </button>
            </div>
          </div>

          {/* 5. Issue Details / Scope */}
          <div>
            <label htmlFor="clientScope" className="block text-xs font-bold text-slate-700 mb-1">
              Issue Description / Work Scope <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              id="clientScope"
              rows={3}
              value={scopeDetails}
              onChange={(e) => setScopeDetails(e.target.value)}
              placeholder="e.g. Hidden pipe seepage in bathroom, tap leakage, sewer line cleaning, or RCC chamber work..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1E9BF0] focus:ring-2 focus:ring-[#1E9BF0]/20 transition-all resize-y"
            ></textarea>
          </div>

          {/* 6. Strict Policy Alert: Site Inspection Charges are Separate */}
          <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 text-slate-800 text-xs space-y-1">
            <div className="font-bold text-amber-900 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Inspection Fee Policy</span>
            </div>
            <p className="text-[11px] text-amber-900/90 leading-relaxed">
              Site inspection charges ({selectedVisitObj.price}) cover professional technician travel, physical assessment, and diagnostic evaluation. <strong>Inspection fees remain separate from work charges and are not deducted from the final repair bill.</strong>
            </p>
          </div>

          {/* 7. Submit Actions */}
          <div className="pt-2 space-y-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl bg-[#0B1F5C] hover:bg-[#1E9BF0] text-white font-bold text-sm shadow-xl shadow-blue-950/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <span>Formatting Booking...</span>
              ) : (
                <>
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Inspection via WhatsApp ({selectedVisitObj.price})</span>
                  <Send className="w-3.5 h-3.5 ml-1" />
                </>
              )}
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 pt-1">
              <span>Direct Calling Helpline:</span>
              <a
                href="tel:8800984286"
                className="font-bold text-[#0B1F5C] hover:text-[#1E9BF0] inline-flex items-center gap-1 text-sm"
              >
                <Phone className="w-3.5 h-3.5 text-[#1E9BF0]" />
                <span>8800984286</span>
              </a>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
