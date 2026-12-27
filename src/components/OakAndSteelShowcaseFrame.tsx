import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Copy,
  Database,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Terminal,
} from 'lucide-react';
import type { PracticalProject } from '../types/course';
import { ImageWithFallback } from './ReusableBlocks';

interface GroomingService {
  id: string;
  name: string;
  duration: string;
  priceNgn: number;
  detail: string;
  featured?: boolean;
}

interface MasterBarber {
  id: string;
  shortName: 'Tunde A.' | 'Chidi O.' | 'Musa K.';
  fullName: string;
  initials: string;
  role: string;
  experience: string;
  rating: string;
  nextSlot: '11:00 AM' | '2:00 PM' | '4:30 PM';
  specialty: string;
}

const GROOMING_SERVICES: GroomingService[] = [
  {
    id: 'skin-fade',
    name: 'Executive Skin Fade',
    duration: '40 min',
    priceNgn: 8500,
    detail: 'Architectural taper, razor line-up & cold mist finish',
  },
  {
    id: 'beard-sculpt',
    name: 'Beard Sculpt & Hot Towel',
    duration: '30 min',
    priceNgn: 5500,
    detail: 'Eucalyptus steam towel, blade contour & cedarwood oil',
  },
  {
    id: 'signature-cut',
    name: 'Oak & Steel Signature Cut',
    duration: '50 min',
    priceNgn: 14000,
    detail: 'Precision haircut, beard sculpt, hot towel & scalp wash',
    featured: true,
  },
  {
    id: 'vip-ritual',
    name: 'VIP Grooming Ritual',
    duration: '75 min',
    priceNgn: 25000,
    detail: 'Full cut, charcoal facial steam, shoulder massage & espresso',
  },
];

const MASTER_BARBERS: MasterBarber[] = [
  {
    id: 'barber-tunde',
    shortName: 'Tunde A.',
    fullName: 'Tunde Adewale',
    initials: 'TA',
    role: 'Master Barber & Fade Director',
    experience: '9 yrs',
    rating: '4.9',
    nextSlot: '2:00 PM',
    specialty: 'Zero-gap skin fades, razor tapers & executive line-ups',
  },
  {
    id: 'barber-chidi',
    shortName: 'Chidi O.',
    fullName: 'Chidi Okafor',
    initials: 'CO',
    role: 'Beard & Razor Architect',
    experience: '7 yrs',
    rating: '4.9',
    nextSlot: '11:00 AM',
    specialty: 'Straight-razor beard geometry & eucalyptus towel rituals',
  },
  {
    id: 'barber-musa',
    shortName: 'Musa K.',
    fullName: 'Musa Kabiru',
    initials: 'MK',
    role: 'Senior Grooming Specialist',
    experience: '11 yrs',
    rating: '5.0',
    nextSlot: '4:30 PM',
    specialty: 'VIP grooming rituals, waves sculpting & scissor work',
  },
];

const TIME_SLOTS = ['11:00 AM', '2:00 PM', '4:30 PM', '6:15 PM'] as const;

const MASTERCLASS_PROMPT = `Build "Oak & Steel Grooming" (Lekki Phase 1, Lagos):
1. Editorial charcoal & warm brass luxury aesthetic with full-bleed
   studio hero, mobile-first 375px layout & zero clutter.
2. Service menu with aligned Naira rates (₦5,500 – ₦25,000) & durations.
3. Interactive chair booking form posting to POST /api/bookings with
   barber availability checks (HTTP 409 on conflict) & digital chair pass.`;

const SUPABASE_SCHEMA = `create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_code text unique not null,
  customer_name text not null,
  phone text not null,
  service_name text not null,
  price_ngn integer not null,
  barber_name text not null,
  slot_time text not null,
  status text default 'confirmed'
);`;

interface OakAndSteelShowcaseFrameProps {
  project: PracticalProject;
  onOpenWorkshop: () => void;
}

export const OakAndSteelShowcaseFrame: React.FC<OakAndSteelShowcaseFrameProps> = ({
  project,
  onOpenWorkshop,
}) => {
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [siteTab, setSiteTab] = useState<'menu' | 'barbers' | 'studio'>('menu');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('signature-cut');
  const [selectedBarber, setSelectedBarber] = useState<MasterBarber['shortName']>('Tunde A.');
  const [selectedSlot, setSelectedSlot] = useState<(typeof TIME_SLOTS)[number]>('2:00 PM');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    code: string;
    name: string;
    phone: string;
    service: GroomingService;
    barber: string;
    slot: string;
  } | null>(null);

  const bookingFormRef = useRef<HTMLDivElement | null>(null);

  const selectedService =
    GROOMING_SERVICES.find((s) => s.id === selectedServiceId) ?? GROOMING_SERVICES[2];

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(MASTERCLASS_PROMPT);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
    } catch {
      setCopiedPrompt(false);
    }
  };

  const jumpToBookingForm = () => {
    setSiteTab('menu');
    setTimeout(() => {
      bookingFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 40);
  };

  const handleBookChair = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    const trimmedPhone = clientPhone.trim();

    if (trimmedName.length < 2) {
      setFormError('Enter your full name to reserve a chair.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setFormError('Enter a valid Nigerian or international phone number.');
      return;
    }

    setFormError(null);
    const code = `OAK-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedBooking({
      code,
      name: trimmedName,
      phone: trimmedPhone,
      service: selectedService,
      barber: selectedBarber,
      slot: selectedSlot,
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10 animate-fade-rise">
      {/* LEFT HALF: Structured Masterclass Prompt + Supabase Database Schema */}
      <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-5 bg-[#0D1119]">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E8C276]">
              Module 8 · Guided Build 0{project.order} · {project.level}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-tight">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              One structured editorial prompt + PostgreSQL schema becomes a high-ticket Lekki
              grooming flagship ready for real Naira bookings.
            </p>
          </div>

          {/* 1. Structured Masterclass Prompt Block */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9AE5F]">
                <Terminal className="w-3.5 h-3.5 shrink-0" />
                Masterclass Prompt · AI Studio
              </p>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/15 bg-white/[0.04] hover:border-[#D9AE5F]/60 text-[11px] font-medium text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    Copy Prompt
                  </>
                )}
              </button>
            </div>
            <pre className="editorial-code-inset whitespace-pre-wrap rounded-xl border border-white/10 bg-[#07090D] p-3.5 font-mono text-[11px] text-slate-200 leading-relaxed overflow-x-auto">
              {MASTERCLASS_PROMPT}
            </pre>
          </div>

          {/* 2. Supabase PostgreSQL Schema Block */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D9AE5F]">
                <Database className="w-3.5 h-3.5 shrink-0" />
                Database Schema · Supabase
              </p>
              <span className="font-mono text-[10px] text-slate-400">RLS Protected</span>
            </div>
            <pre className="editorial-code-inset rounded-xl border border-white/10 bg-[#07090D] p-3.5 font-mono text-[11px] text-slate-200 leading-relaxed overflow-x-auto">
              {SUPABASE_SCHEMA}
            </pre>
          </div>
        </div>

        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
          <p className="font-mono text-[11px] text-slate-400">
            Prompt + Schema → Live Luxury Website
          </p>
          <button
            type="button"
            onClick={onOpenWorkshop}
            className="inline-flex items-center gap-2 rounded-xl bg-[#D9AE5F] hover:bg-[#E8C276] text-[#07090D] font-semibold text-xs sm:text-sm px-5 py-2.5 cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            Open 6-Stage Build Workshop
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* RIGHT HALF: Authentic Luxury Miniature Website for Oak & Steel Grooming */}
      <div className="lg:col-span-7 flex flex-col bg-[#0C0B0A]">
        {/* Crisp Browser Bar */}
        <div className="px-4 sm:px-5 py-2.5 border-b border-white/10 bg-[#0D1119] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/10 bg-[#07090D]/60 font-mono text-[11px] text-slate-300 min-w-0">
              <Lock className="w-3 h-3 text-[#D9AE5F] shrink-0" />
              <span className="truncate">https://oakandsteel.ng</span>
            </div>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E8C276] whitespace-nowrap shrink-0">
            Live Interactive Site
          </span>
        </div>

        {/* Embedded Oak & Steel Grooming Luxury Website Viewport */}
        <div className="oak-site-canvas keep-photo-dark flex-1 flex flex-col bg-[#0C0B0A] text-[#FAF6EE]">
          {/* 1. Full-Bleed Atmospheric Barbershop Hero */}
          <div className="relative min-h-[240px] sm:min-h-[260px] flex flex-col justify-between overflow-hidden border-b border-white/10">
            <ImageWithFallback
              src="/src/assets/images/project_barbing_salon_1798072657440.jpg"
              alt="Oak & Steel Grooming luxury barbershop studio in Lekki Phase 1"
              className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
            />
            {/* Editorial Warm-Charcoal Scrim for Crisp Typography */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0C0B0A]/92 via-[#0C0B0A]/72 to-[#0C0B0A]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A] via-[#0C0B0A]/30 to-[#0C0B0A]/55" />

            {/* Embedded Website Single-Row Header */}
            <div className="relative z-10 px-5 sm:px-6 pt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSiteTab('menu')}
                className="font-display text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#FAF6EE] cursor-pointer whitespace-nowrap"
              >
                OAK <span className="text-[#D9AE5F]">&amp;</span> STEEL
              </button>

              <nav aria-label="Oak and Steel preview navigation" className="flex items-center gap-4 sm:gap-5">
                {[
                  { id: 'menu' as const, label: 'Menu & Book' },
                  { id: 'barbers' as const, label: 'Barbers' },
                  { id: 'studio' as const, label: 'Studio' },
                ].map((nav) => {
                  const active = siteTab === nav.id;
                  return (
                    <button
                      key={nav.id}
                      type="button"
                      onClick={() => setSiteTab(nav.id)}
                      className={`pb-1 text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border-b-2 ${
                        active
                          ? 'border-[#D9AE5F] text-[#E8C276]'
                          : 'border-transparent text-stone-300 hover:text-white'
                      }`}
                    >
                      {nav.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Hero Editorial Copy */}
            <div className="relative z-10 px-5 sm:px-6 pb-5 pt-8 max-w-lg">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E8C276]">
                Lekki Phase 1 · Lagos · Est. 2021
              </p>
              <h4 className="font-display text-2xl sm:text-[30px] font-semibold text-[#FAF6EE] tracking-tight leading-[1.08] mt-1.5">
                Precision Cuts. Zero Waiting Room.
              </h4>
              <p className="text-xs sm:text-[13px] text-stone-200 mt-2 leading-relaxed">
                Architectural fades, eucalyptus hot-towel rituals &amp; guaranteed chair slots on
                Admiralty Way.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  onClick={jumpToBookingForm}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#0C0B0A] font-semibold text-xs px-3.5 py-2 transition-colors cursor-pointer tabular-nums whitespace-nowrap"
                >
                  <span>Reserve Chair · ₦{selectedService.priceNgn.toLocaleString('en-NG')}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-stone-300 tabular-nums">
                  <Star className="w-3 h-3 fill-[#D9AE5F] text-[#D9AE5F]" />
                  4.9 (312 reviews) · Tue–Sun, 9am–8pm
                </span>
              </div>
            </div>
          </div>

          {/* 2. Interactive Website Body */}
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
            {siteTab === 'menu' && (
              <>
                {/* Editorial Hospitality Grooming Menu Ledger */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8C276]">
                      Grooming Menu · Tap to Select Package
                    </p>
                    <span className="font-mono text-[10px] text-stone-400 tabular-nums">
                      All rates in NGN (₦)
                    </span>
                  </div>

                  <div className="rounded-xl border border-white/10 divide-y divide-white/10 overflow-hidden oak-surface bg-[#141210]">
                    {GROOMING_SERVICES.map((service) => {
                      const isSelected = service.id === selectedService.id;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setSelectedServiceId(service.id);
                            setConfirmedBooking(null);
                          }}
                          className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D9AE5F] ${
                            isSelected
                              ? 'oak-surface-active bg-[#D9AE5F]/10'
                              : 'hover:bg-white/[0.03]'
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                isSelected
                                  ? 'border-[#D9AE5F] bg-[#D9AE5F] text-[#0C0B0A]'
                                  : 'border-white/25'
                              }`}
                            >
                              {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span
                                  className={`font-display text-xs sm:text-sm font-semibold leading-snug ${
                                    isSelected ? 'text-[#E8C276]' : 'text-[#FAF6EE]'
                                  }`}
                                >
                                  {service.name}
                                </span>
                                {service.featured && (
                                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#E8C276]">
                                    · Most Booked
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-stone-400 mt-0.5 truncate sm:whitespace-normal">
                                {service.detail}
                              </p>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <p className="font-mono text-xs sm:text-sm font-semibold tabular-nums text-[#FAF6EE]">
                              ₦{service.priceNgn.toLocaleString('en-NG')}
                            </p>
                            <p className="font-mono text-[10px] text-stone-400 inline-flex items-center gap-1 justify-end tabular-nums">
                              <Clock className="w-2.5 h-2.5" />
                              {service.duration}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Concierge Chair Reservation Form / Instant Digital Pass */}
                <div ref={bookingFormRef}>
                  {confirmedBooking ? (
                    <div className="rounded-xl border border-emerald-400/35 bg-emerald-950/30 p-4 space-y-3 animate-fade-rise">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          Chair Pass Issued · POST /api/bookings (201)
                        </span>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#FAF6EE]">
                          {confirmedBooking.code}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs pt-2.5 border-t border-white/10">
                        <div>
                          <span className="font-mono text-[10px] uppercase text-stone-400 block">
                            Guest
                          </span>
                          <span className="font-medium text-[#FAF6EE]">{confirmedBooking.name}</span>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase text-stone-400 block">
                            Package
                          </span>
                          <span className="font-medium text-[#FAF6EE] tabular-nums">
                            {confirmedBooking.service.name}
                          </span>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase text-stone-400 block">
                            Barber &amp; Slot
                          </span>
                          <span className="text-stone-200 tabular-nums">
                            {confirmedBooking.barber} · {confirmedBooking.slot}
                          </span>
                        </div>
                        <div>
                          <span className="font-mono text-[10px] uppercase text-stone-400 block">
                            Rate Due
                          </span>
                          <span className="font-mono font-semibold text-[#E8C276] tabular-nums">
                            ₦{confirmedBooking.service.priceNgn.toLocaleString('en-NG')}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setConfirmedBooking(null);
                          setClientName('');
                          setClientPhone('');
                        }}
                        className="text-xs font-medium text-[#E8C276] hover:underline cursor-pointer"
                      >
                        Reserve another appointment →
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleBookChair}
                      className="oak-surface rounded-xl border border-white/10 bg-[#141210] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8C276]">
                          Instant Chair Booking
                        </p>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-stone-400">
                          <Calendar className="w-3 h-3 text-[#D9AE5F]" />
                          Today · Lekki Studio
                        </span>
                      </div>

                      {/* Barber & Slot Selectors */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="flex flex-wrap gap-1.5">
                          {MASTER_BARBERS.map((barber) => {
                            const active = selectedBarber === barber.shortName;
                            return (
                              <button
                                key={barber.id}
                                type="button"
                                onClick={() => setSelectedBarber(barber.shortName)}
                                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                                  active
                                    ? 'bg-[#D9AE5F] border-[#D9AE5F] text-[#0C0B0A] font-semibold'
                                    : 'border-white/10 bg-[#0C0B0A] text-stone-300 hover:border-white/25'
                                }`}
                              >
                                {barber.shortName}
                              </button>
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap gap-1.5 sm:justify-end">
                          {TIME_SLOTS.map((slot) => {
                            const active = selectedSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setSelectedSlot(slot)}
                                className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] tabular-nums border transition-colors cursor-pointer whitespace-nowrap ${
                                  active
                                    ? 'border-[#D9AE5F] bg-[#D9AE5F]/15 text-[#E8C276] font-semibold'
                                    : 'border-white/10 bg-[#0C0B0A] text-stone-300 hover:border-white/25'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Guest Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => {
                            setClientName(e.target.value);
                            if (formError) setFormError(null);
                          }}
                          placeholder="Full name (e.g. Tobi Adeyemi)"
                          aria-label="Client full name"
                          className="oak-input w-full rounded-lg border border-white/15 bg-[#0C0B0A] px-3 py-2 text-xs text-[#FAF6EE] placeholder:text-stone-500 focus:outline-none focus:border-[#D9AE5F]"
                        />
                        <input
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => {
                            setClientPhone(e.target.value);
                            if (formError) setFormError(null);
                          }}
                          placeholder="WhatsApp / Phone (0803 123 4567)"
                          aria-label="Client phone number"
                          className="oak-input w-full rounded-lg border border-white/15 bg-[#0C0B0A] px-3 py-2 text-xs text-[#FAF6EE] placeholder:text-stone-500 focus:outline-none focus:border-[#D9AE5F]"
                        />
                      </div>

                      {formError && (
                        <p className="text-[11px] font-medium text-rose-300">{formError}</p>
                      )}

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#0C0B0A] font-semibold text-xs py-2.5 px-4 transition-colors cursor-pointer tabular-nums"
                      >
                        <span>
                          Confirm {selectedService.name} · ₦
                          {selectedService.priceNgn.toLocaleString('en-NG')}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </button>
                    </form>
                  )}
                </div>
              </>
            )}

            {siteTab === 'barbers' && (
              <div className="space-y-3 animate-fade-rise">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8C276]">
                    Master Barbers · Lekki Phase 1
                  </p>
                  <span className="font-mono text-[10px] text-stone-400">
                    Select a barber to pre-fill booking
                  </span>
                </div>

                <div className="space-y-2.5">
                  {MASTER_BARBERS.map((barber) => {
                    const isChosen = selectedBarber === barber.shortName;
                    return (
                      <div
                        key={barber.id}
                        className={`oak-surface rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                          isChosen
                            ? 'oak-surface-active border-[#D9AE5F]/55 bg-[#D9AE5F]/10'
                            : 'border-white/10 bg-[#141210]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="w-10 h-10 rounded-full border border-[#D9AE5F]/45 bg-[#0C0B0A] text-[#E8C276] font-display text-xs font-semibold flex items-center justify-center shrink-0">
                            {barber.initials}
                          </span>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h5 className="font-display text-sm font-semibold text-[#FAF6EE]">
                                {barber.fullName}
                              </h5>
                              <span className="font-mono text-[10px] text-[#E8C276] tabular-nums">
                                ★ {barber.rating} · {barber.experience}
                              </span>
                            </div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400 mt-0.5">
                              {barber.role}
                            </p>
                            <p className="text-xs text-stone-300 mt-1">{barber.specialty}</p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedBarber(barber.shortName);
                            setSelectedSlot(barber.nextSlot);
                            setConfirmedBooking(null);
                            setSiteTab('menu');
                          }}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#0C0B0A] font-semibold text-xs px-3.5 py-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                        >
                          <span>Book {barber.nextSlot}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {siteTab === 'studio' && (
              <div className="space-y-4 animate-fade-rise">
                <div className="oak-surface rounded-xl border border-white/10 bg-[#141210] p-4 sm:p-5 space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E8C276]">
                    Flagship Studio · Admiralty Way
                  </p>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#D9AE5F] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-display text-sm font-semibold text-[#FAF6EE]">
                        14 Admiralty Way, Lekki Phase 1, Lagos
                      </p>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Tuesday – Sunday · 9:00 AM – 8:00 PM · Valet parking on-site
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    {
                      icon: Coffee,
                      title: 'Complimentary Espresso',
                      desc: 'Freshly pulled roast or chilled hibiscus on arrival.',
                    },
                    {
                      icon: Sparkles,
                      title: 'Eucalyptus Towels',
                      desc: 'Essential-oil steam finish included on every cut.',
                    },
                    {
                      icon: ShieldCheck,
                      title: 'Zero-Wait Policy',
                      desc: 'HTTP 409 slot lock prevents double-booked chairs.',
                    },
                  ].map((perk) => (
                    <div
                      key={perk.title}
                      className="oak-surface rounded-xl border border-white/10 bg-[#141210] p-3.5 space-y-1.5"
                    >
                      <perk.icon className="w-4 h-4 text-[#D9AE5F]" />
                      <p className="font-display text-xs font-semibold text-[#FAF6EE]">
                        {perk.title}
                      </p>
                      <p className="text-[11px] text-stone-400 leading-relaxed">{perk.desc}</p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSiteTab('menu')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D9AE5F] hover:bg-[#E8C276] text-[#0C0B0A] font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                >
                  <span>Return to Grooming Menu &amp; Booking</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
