'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Wrench, Zap, Sparkles, CheckCircle2 } from 'lucide-react';

interface GalleryItem {
  id: number;
  category: 'plumbing';
  title: string;
  scope: string;
  image: string;
  tag: string;
}

const galleryData: GalleryItem[] = [
  {
    id: 1,
    category: 'plumbing',
    title: 'Luxury Bathroom Suite & Sanitary Fitting',
    scope: 'Wall-Hung Commode • Thermostatic Rain Shower Diverter • Countertop Basin',
    image: '/assets/luxury-bathroom-suite.jpg',
    tag: 'Sanitary Ware'
  },
  {
    id: 2,
    category: 'plumbing',
    title: 'Concealed CPVC Water Supply Pipelines',
    scope: 'Hydrostatic Pressure Tested • Astral/Ashirvad CPVC • Zero-Leak Manifold',
    image: '/assets/hd-plumbing-pipes.jpg',
    tag: 'Concealed Piping'
  },
  {
    id: 3,
    category: 'plumbing',
    title: 'Concealed Leakage Diagnostics & Joint Seepage Repair',
    scope: 'Acoustic Diagnostic Testing • Surgical Tile Intervention • Pressure Restored',
    image: '/assets/hd-leak-repair.jpg',
    tag: 'Leakage Diagnostics'
  },
  {
    id: 4,
    category: 'plumbing',
    title: 'Overhead Water Storage Tank & Manifold Piping',
    scope: 'Ball Valve Isolation • Auto Float Valve • Vent Pipe • Heavy Drain Washout',
    image: '/assets/hd-water-tank.jpg',
    tag: 'Storage Tanks'
  },
  {
    id: 5,
    category: 'plumbing',
    title: 'Hydrostatic CPVC Pressure Testing',
    scope: '10 Bar Pressure Gauge Calibration • Zero Drop Holding • Pre-Concealment Proof',
    image: '/assets/hd-pressure-test.jpg',
    tag: 'Pressure Testing'
  },
  {
    id: 6,
    category: 'plumbing',
    title: 'High-Rise Building Shaft Plumbing & Stacks',
    scope: '110mm SWR PVC Soil Waste • Acoustic Clamping • Floor Trap Odor Barrier',
    image: '/assets/hd-building-plumbing.jpg',
    tag: 'Shaft Stacks'
  }
];

export default function InspirationGallery() {
  const [filter, setFilter] = useState<'all' | 'plumbing'>('all');

  const filteredItems = filter === 'all'
    ? galleryData
    : galleryData.filter((item) => item.category === filter);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#0B1F5C] text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#1E9BF0]" />
            <span>Technical Quality Standards &amp; Workmanship</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Plumbing &amp; Civil Project Standards
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Showcase of genuine plumbing installations and pipeline engineering setups executed across Noida, Greater Noida, Ghaziabad, and Delhi NCR.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              filter === 'all'
                ? 'bg-[#0B1F5C] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Work
          </button>
          <button
            onClick={() => setFilter('plumbing')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              filter === 'plumbing'
                ? 'bg-[#1E9BF0] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Wrench className="w-3 h-3" />
            <span>Plumbing</span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
              <Image
                src={item.image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover blur-md scale-110 opacity-55"
              />
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="relative z-10 object-contain group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
              <div className="absolute top-3 left-3 z-20">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full text-white backdrop-blur-md ${
                  item.category === 'plumbing' ? 'bg-[#1E9BF0]/90' : 'bg-amber-600/90'
                }`}>
                  {item.tag}
                </span>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h3 className="font-bold text-sm text-slate-900 group-hover:text-[#1E9BF0] transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                  {item.scope}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Verified Quality Standard</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
