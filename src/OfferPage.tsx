import BookingCalendar from './BookingCalendar';
import { Reveal, ScrollProgressBar } from './Reveal';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Star,
  Instagram,
  Mail,
  Linkedin,
  Minus,
  Plus,
  X
} from 'lucide-react';

export default function OfferPage() {
  const calendlyBookingUrl = 'https://calendly.com/thomasvisualeditor/30min';
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const scrollToCalendar = () => {
    const el = document.getElementById('offer-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.open(calendlyBookingUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const scrollToValueStack = () => {
    const el = document.getElementById('value-stack');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const valueStackItems = [
    {
      tag: 'CORE',
      isCore: true,
      value: '$2,000/mo',
      valueNote: 'Core deliverable',
      title: '4x Master YouTube Episodes',
      meta: '10 to 20 min each · 1 video per week',
      outcome:
        'Story-first pacing that keeps viewers watching past the 3-minute drop-off, led and reviewed directly by Thomas.',
      bullets: [
        'Custom After Effects motion graphics and Rec.709 color grade',
        'Clean studio audio leveling, sound design, and B-roll pacing'
      ]
    },
    {
      tag: 'BONUS 01',
      isCore: false,
      value: '$1,200/mo',
      valueNote: 'Included free',
      title: '12x Vertical Reels, TikToks & Shorts',
      meta: '3 clips per week · cut from your weekly filming',
      outcome:
        'Daily short-form reach across Instagram, TikTok, and YouTube Shorts without filming a single extra minute.',
      bullets: [
        'Pulled directly from the sharpest moments of your long-form footage',
        'Clean kinetic typography and hook pacing tuned for vertical feeds'
      ]
    },
    {
      tag: 'BONUS 02',
      isCore: false,
      value: '$400/mo',
      valueNote: 'Included free',
      title: '4x High-CTR Custom Thumbnails',
      meta: '2 visual concepts per YouTube episode',
      outcome:
        'High-contrast packaging built for small phone screens so your videos actually earn the click.',
      bullets: [
        '2 distinct thumbnail angles per video for A/B click testing',
        'Matched directly to your opening hook for higher click-to-watch retention'
      ]
    },
    {
      tag: 'BONUS 03',
      isCore: false,
      value: '$500/mo',
      valueNote: 'Included free',
      title: 'Weekly Pre-Shoot Hook & Script Audit',
      meta: 'Reviewed before you hit record',
      outcome:
        'Send rough bullet points ahead of filming. Thomas sharpens your first 30 seconds so viewers stay.',
      bullets: [
        'Direct notes on your opening 3-second verbal and visual hook',
        'Prevents weak intros and cuts wasted re-shooting time'
      ]
    },
    {
      tag: 'BONUS 04',
      isCore: false,
      value: '$400/mo',
      valueNote: 'Included free',
      title: 'Private Frame.io Suite & Unlimited Revisions',
      meta: 'Direct Slack or WhatsApp access',
      outcome:
        'Drop raw files in one shared folder and click any frame to leave notes. We refine every cut until you sign off.',
      bullets: [
        'Timestamped visual feedback directly on the video player',
        'Unlimited revisions included with direct founder-to-editor communication'
      ]
    }
  ];

  const comparisonRows = [
    {
      metric: 'Weekly time',
      oldWay: '15 to 20 hours editing, revising & chasing',
      engine: '45 minutes filming once a week'
    },
    {
      metric: 'Who edits',
      oldWay: '3 freelancers or junior agency contractors',
      engine: 'Thomas leads direction, cuts & final QA'
    },
    {
      metric: 'Turnaround',
      oldWay: 'Missed upload days and slow replies',
      engine: '48-hour first draft, or that video is free'
    },
    {
      metric: 'Monthly output',
      oldWay: '4 videos, separate cost for Reels & thumbs',
      engine: '4 YouTube + 12 Reels + 4 Thumbnails'
    },
    {
      metric: 'Monthly cost',
      oldWay: '$4,500+ across disconnected hires',
      engine: '$2,500 flat (month-to-month)'
    }
  ];

  const faqs = [
    {
      q: 'How much of my time is actually required?',
      a: '45 minutes once a week. You send rough bullet points for a quick hook check, sit down to record, and drop the raw files in our shared Google Drive. We handle all editing, motion graphics, sound mixing, thumbnails, and vertical cuts.'
    },
    {
      q: 'How does the 48-Hour On-Time Guarantee work?',
      a: 'We lock in your weekly upload schedule during onboarding. Every scheduled first draft lands in your Frame.io workspace within 48 hours of receiving your raw footage. If a draft ever arrives late, that video is 100% free and we refund its prorated value immediately.'
    },
    {
      q: 'Why do you limit onboarding to 1 new client per month?',
      a: 'Volume agencies sign 20 accounts and pass your footage to rotating junior freelancers. Thomas personally leads your creative direction, builds your edit style, and reviews every deliverable before it hits Frame.io. Capping onboarding at 1 new partner per month protects 48-hour speed and senior quality.'
    },
    {
      q: 'Is there a long-term contract or lock-in?',
      a: 'No. This is a month-to-month retainer. You can pause or cancel anytime with 14 days notice before your next billing date.'
    },
    {
      q: 'How do revisions work if I want changes?',
      a: 'You get unlimited revisions inside your private Frame.io workspace. Click any frame on the timeline to leave a note, and we turn around tweaks quickly until the master cut is ready to publish.'
    },
    {
      q: 'What happens on the 30-minute strategy call?',
      a: "We review your current channel, look at what is costing you viewer drop-off, map out your first 4 episodes, and confirm if this month's partner seat is open. If it is not a fit, you still walk away with a clear content plan."
    }
  ];

  return (
    <div className="min-h-screen bg-[#f3f3f1] text-[#141414] relative">
      <ScrollProgressBar />

      {/* Skip to Content Link (WCAG 2.2 AA) */}
      <a
        href="#offer-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#141414] focus:text-white focus:rounded-full focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      {/* FLOATING DARK CAPSULE HEADER */}
      <header className="sticky top-0 z-40 w-full pt-3.5 sm:pt-4 px-4 pointer-events-none">
        <div className="pointer-events-auto max-w-[680px] mx-auto rounded-full bg-[#141414]/95 backdrop-blur-md text-white pl-2.5 pr-2 py-2 shadow-[var(--shadow-nav)] flex items-center justify-between gap-3 border border-white/10">
          <div className="flex items-center gap-2.5 min-w-0">
            <a
              href="/"
              aria-label="Return to Main Portfolio"
              className="px-3 h-9 rounded-full bg-white/10 hover:bg-white/20 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-white/90 hover:text-white transition-colors shrink-0 whitespace-nowrap"
              title="Return to Main Portfolio"
            >
              <ArrowLeft size={13} />
              <span className="hidden sm:inline">Portfolio</span>
            </a>

            <a href="/" className="flex items-center gap-2.5 group min-w-0 pl-1">
              <img
                src="/thomas_portrait.jpg"
                alt="Thomas Nguyen"
                className="w-7 h-7 rounded-full object-cover grayscale contrast-110 ring-1 ring-white/20 shrink-0"
              />
              <div className="flex flex-col text-left min-w-0">
                <span className="font-medium text-[13px] text-white leading-none whitespace-nowrap">
                  Thomas Nguyen
                </span>
                <span className="text-[10px] text-white/60 mt-0.5 whitespace-nowrap">
                  Private Retainer Offer
                </span>
              </div>
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToCalendar}
            className="px-4 h-9 bg-white hover:bg-[#efefed] active:scale-[0.98] text-[#141414] text-xs font-medium rounded-full transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
          >
            <span className="sm:hidden">Book Call</span>
            <span className="hidden sm:inline">Book a Call</span>
            <ArrowRight size={12} />
          </button>
        </div>
      </header>

      <main id="offer-main" className="relative z-10">
        {/* ========================================================================= */}
        {/* BAND 1: FULL-BLEED 2026 STUDIO OFFER HERO                                 */}
        {/* ========================================================================= */}
        <section className="relative w-full px-6 sm:px-10 pt-14 sm:pt-22 pb-14 sm:pb-20 text-center">
          <div className="max-w-[960px] mx-auto flex flex-col items-center">
            <Reveal immediate delay={20} y={8}>
              <div className="relative inline-flex items-center justify-center mb-7">
                <img
                  src="/thomas_portrait.jpg"
                  alt="Thomas Nguyen"
                  className="w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] rounded-full object-cover grayscale contrast-115 ring-4 ring-white shadow-sm"
                />
                <div className="absolute -right-[94px] sm:-right-[108px] top-1 -rotate-6 bg-white rounded-full px-3 py-1.5 shadow-[var(--shadow-pill)] flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse shrink-0" />
                  <span className="text-[11px] font-medium text-[#141414]">1 partner / mo</span>
                </div>
              </div>
            </Reveal>

            <Reveal immediate delay={50} y={8}>
              <h1 className="text-[28px] sm:text-[44px] lg:text-[52px] font-medium tracking-[-0.03em] leading-[1.12] max-w-4xl mx-auto">
                <span className="block sm:whitespace-nowrap hero-gradient-text">
                  Turn 45 minutes a week
                </span>
                <span className="block sm:whitespace-nowrap hero-gradient-text">
                  into 16 client-ready videos.
                </span>
              </h1>
            </Reveal>

            <Reveal immediate delay={240} y={10}>
              <p className="text-[14px] sm:text-[15.5px] text-[#6b6b6b] leading-[1.6] max-w-xl mx-auto font-normal pt-5">
                4 YouTube episodes, 12 vertical Reels, and 4 thumbnails every month. Every first draft lands in 48 hours, or that video is free.
              </p>
            </Reveal>

            <Reveal immediate delay={300} y={10}>
              <div className="pt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={scrollToCalendar}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#141414] hover:bg-[#262626] active:scale-[0.99] text-white text-sm font-medium rounded-full shadow-[var(--shadow-cta)] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowRight size={14} />
                </button>

                <button
                  type="button"
                  onClick={scrollToValueStack}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white hover:bg-[#efefed] text-sm font-medium text-[#141414] shadow-[var(--shadow-pill)] transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>See Breakdown</span>
                  <span aria-hidden="true">↓</span>
                </button>
              </div>

              <div className="pt-6 space-y-1.5">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <div className="flex items-center -space-x-2">
                    <img
                      src="/clients/yoni_smolyar.jpg"
                      alt="Yoni Smolyar"
                      className="w-7 h-7 rounded-full object-cover border-2 border-[#f3f3f1]"
                    />
                    <img
                      src="/clients/raul_ocana.jpg"
                      alt="Raul Ocana"
                      className="w-7 h-7 rounded-full object-cover border-2 border-[#f3f3f1]"
                    />
                    <img
                      src="/clients/vlady.jpg"
                      alt="Vlady"
                      className="w-7 h-7 rounded-full object-cover border-2 border-[#f3f3f1]"
                    />
                    <img
                      src="/clients/eugene_fomin.jpg"
                      alt="Eugene Fomin"
                      className="w-7 h-7 rounded-full object-cover border-2 border-[#f3f3f1]"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#6b6b6b]">
                    <div className="flex items-center gap-0.5 text-[#141414]" aria-label="Rated 4.9 out of 5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={11} fill="currentColor" />
                      ))}
                    </div>
                    <span>
                      <strong className="text-[#141414] font-medium">4.9 out of 5.0</strong> from 20+ Founders
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#6b6b6b] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
                  <span>800+ videos shipped</span>
                  <span aria-hidden="true">·</span>
                  <span>48-hour delivery SLA</span>
                  <span aria-hidden="true">·</span>
                  <span>Month-to-month, no lock-in</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 2: 3-STEP RHYTHM + UNIFIED COMPARISON TABLE                          */}
        {/* ========================================================================= */}
        <section className="py-12 sm:py-16">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-14">
            {/* Effortless 3-Step Rhythm Strip */}
            <Reveal>
              <div className="rounded-[28px] bg-white shadow-[var(--shadow-card)] overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#efefed]">
                  <div className="p-6 sm:p-8 text-left space-y-2.5">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-[#efefed] text-xs font-medium text-[#141414] flex items-center justify-center">
                        1
                      </span>
                      <span className="text-xs font-medium text-[#6b6b6b]">45 mins/week</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-medium text-[#141414] tracking-tight">
                      Record &amp; drop in Drive
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6b6b6b] leading-relaxed">
                      Send rough bullets, film once a week, upload raw clips.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 text-left space-y-2.5">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-[#efefed] text-xs font-medium text-[#141414] flex items-center justify-center">
                        2
                      </span>
                      <span className="text-xs font-medium text-[#6b6b6b]">48-hour turnaround</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-medium text-[#141414] tracking-tight">
                      We edit your weekly batch
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6b6b6b] leading-relaxed">
                      1 YouTube episode, 3 vertical Reels, and 2 thumbnail options every week (16 videos/month).
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 text-left space-y-2.5">
                    <div className="inline-flex items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-[#efefed] text-xs font-medium text-[#141414] flex items-center justify-center">
                        3
                      </span>
                      <span className="text-xs font-medium text-[#6b6b6b]">Unlimited tweaks</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-medium text-[#141414] tracking-tight">
                      Review on Frame.io &amp; post
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6b6b6b] leading-relaxed">
                      Click any frame for notes, approve, and publish everywhere.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Unified 3-Column Comparison Table */}
            <div className="space-y-7">
              <Reveal>
                <div className="text-center space-y-2 max-w-2xl mx-auto">
                  <h2 className="text-[28px] sm:text-[38px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.12] [text-wrap:balance]">
                    Why founders stop juggling freelancers.
                  </h2>
                  <p className="text-sm text-[#6b6b6b] [text-wrap:balance]">
                    Replace three disconnected hires with one senior partner at nearly half the cost.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="rounded-[28px] bg-white shadow-[var(--shadow-card)] overflow-hidden">
                  {/* Desktop 3-Column Table */}
                  <div className="hidden md:block">
                    <div className="grid grid-cols-[200px_1fr_1fr] bg-[#fafaf8] border-b border-[#efefed]">
                      <div className="px-6 py-4 text-[11px] uppercase tracking-wider font-medium text-[#6b6b6b] text-left">
                        Metric
                      </div>
                      <div className="px-6 py-4 text-[11px] uppercase tracking-wider font-medium text-[#6b6b6b] text-left border-l border-[#efefed]">
                        Freelancers &amp; Volume Agencies
                      </div>
                      <div className="px-6 py-4 text-[11px] uppercase tracking-wider font-medium text-[#141414] text-left border-l border-[#efefed] bg-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#22c55e] shrink-0" aria-hidden="true" />
                        <span>The 30-Day Content Engine</span>
                      </div>
                    </div>

                    <div className="divide-y divide-[#efefed]">
                      {comparisonRows.map((row, idx) => (
                        <div key={idx} className="grid grid-cols-[200px_1fr_1fr] items-center text-left">
                          <div className="px-6 py-4 text-xs font-medium text-[#6b6b6b]">
                            {row.metric}
                          </div>
                          <div className="px-6 py-4 text-sm text-[#6b6b6b] border-l border-[#efefed] bg-[#fafaf8]/60 flex items-center gap-2.5 h-full">
                            <X size={14} className="text-[#991b1b] shrink-0" aria-hidden="true" />
                            <span>{row.oldWay}</span>
                          </div>
                          <div className="px-6 py-4 text-sm font-medium text-[#141414] border-l border-[#efefed] bg-white flex items-center gap-2.5 h-full">
                            <Check size={14} className="text-[#1591DC] shrink-0 stroke-[2.2]" aria-hidden="true" />
                            <span>{row.engine}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Compact Stacked Rows */}
                  <div className="md:hidden divide-y divide-[#efefed]">
                    {comparisonRows.map((row, idx) => (
                      <div key={idx} className="p-5 space-y-2.5 text-left">
                        <div className="text-[11px] uppercase tracking-wider font-medium text-[#6b6b6b]">
                          {row.metric}
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex items-start gap-2 text-xs text-[#6b6b6b]">
                            <X size={13} className="text-[#991b1b] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{row.oldWay}</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm font-medium text-[#141414]">
                            <Check size={14} className="text-[#1591DC] shrink-0 mt-0.5 stroke-[2.2]" aria-hidden="true" />
                            <span>{row.engine}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 3: VALUE STACK & MATH RECEIPT                                        */}
        {/* ========================================================================= */}
        <section id="value-stack" className="py-16 sm:py-22 scroll-mt-20">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-10">
            <Reveal>
              <div className="text-center space-y-2.5 max-w-2xl mx-auto">
                <h2 className="text-[28px] sm:text-[38px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.12] [text-wrap:balance]">
                  Everything included every 30 days.
                </h2>
                <p className="text-sm text-[#6b6b6b] [text-wrap:balance]">
                  Compare each deliverable against standalone market rates so you can see the exact value.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-[28px] overflow-hidden shadow-[var(--shadow-card)] bg-white">
                {/* Top Dark Charcoal Header Bar */}
                <div className="bg-[#141414] text-white px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-0.5 rounded-full bg-white text-[#141414] text-[10px] font-medium uppercase tracking-wider">
                      All-In-One Retainer
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-white">
                      The 30-Day Content Engine
                    </span>
                  </div>
                  <span className="text-xs font-medium text-white/80">
                    16 Videos + 4 Thumbnails Monthly
                  </span>
                </div>

                {/* Itemized Stack Rows */}
                <div className="bg-white divide-y divide-[#efefed] px-6 sm:px-8">
                  {valueStackItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-5 sm:py-6 flex flex-col md:flex-row md:items-start justify-between gap-4"
                    >
                      <div className="space-y-2 max-w-2xl flex-1 text-left">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider ${
                              item.isCore
                                ? 'bg-[#141414] text-white'
                                : 'bg-[#efefed] text-[#141414]'
                            }`}
                          >
                            {item.tag}
                          </span>
                          <span className="text-xs text-[#6b6b6b] font-medium">
                            {item.meta}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-medium text-[#141414] tracking-tight">
                          {item.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#6b6b6b] leading-relaxed">
                          {item.outcome}
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-0.5">
                          {item.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2 text-xs text-[#141414]">
                              <Check size={14} className="text-[#1591DC] shrink-0 mt-0.5 stroke-[2]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="shrink-0 flex md:flex-col items-baseline md:items-end justify-between md:justify-start gap-1.5 pt-3 md:pt-0 md:text-right border-t md:border-t-0 border-[#efefed]">
                        <span
                          className={`text-base sm:text-lg font-semibold tracking-[-0.02em] ${
                            item.isCore ? 'text-[#141414]' : 'text-[#8a8a86] line-through'
                          }`}
                        >
                          {item.value}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            item.isCore ? 'text-[#6b6b6b]' : 'text-[#15803d]'
                          }`}
                        >
                          {item.valueNote}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Investment Summary Footer */}
                <div className="bg-[#fafaf8] px-6 sm:px-8 py-6 sm:py-8 border-t border-[#efefed]">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-2.5 text-left">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs sm:text-sm text-[#6b6b6b]">
                          Total standalone market value:
                        </span>
                        <span className="text-base font-medium text-[#8a8a86] line-through">
                          $4,500 / month
                        </span>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="text-xs uppercase tracking-wider text-[#6b6b6b] font-medium">
                          Your monthly investment:
                        </span>
                        <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                          <span className="text-4xl sm:text-5xl font-semibold text-[#141414] tracking-[-0.02em]">
                            $2,500
                          </span>
                          <span className="text-sm text-[#6b6b6b]">/ month</span>
                        </span>
                      </div>

                      <div className="space-y-0.5 pt-0.5">
                        <p className="text-xs sm:text-sm font-medium text-[#141414]">
                          Save $2,000 every month · Only $156 per finished video
                        </p>
                        <p className="text-xs text-[#6b6b6b]">
                          Half the cost of one full-time editor ($5,000+/mo), with zero hiring or training.
                        </p>
                      </div>
                    </div>

                    <div className="w-full md:w-auto flex flex-col items-stretch md:items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={scrollToCalendar}
                        className="w-full md:w-auto px-7 py-3.5 rounded-full bg-[#141414] hover:bg-[#262626] active:scale-[0.99] text-white text-sm font-medium shadow-[var(--shadow-cta)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Book a Call</span>
                        <ArrowRight size={15} />
                      </button>
                      <span className="text-[11px] text-[#6b6b6b] text-center md:text-right">
                        Month-to-month · Pause or cancel anytime with 14 days notice
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 4: GUARANTEE + HONEST SCARCITY + PROOF STRIP                         */}
        {/* ========================================================================= */}
        <section className="py-12 sm:py-16">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-6">
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
                <div className="bg-white rounded-[28px] p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#efefed] text-[10px] uppercase tracking-wider font-medium text-[#141414]">
                    Risk Reversal
                  </span>
                  <h3 className="text-xl sm:text-2xl font-medium text-[#141414] tracking-[-0.02em]">
                    The 48-Hour On-Time Guarantee
                  </h3>

                  <p className="text-xs sm:text-sm text-[#6b6b6b] leading-relaxed">
                    Missed deadlines slow down your upload schedule. Every scheduled video lands in your Frame.io workspace within 48 hours of footage handoff.
                  </p>

                  <p className="text-xs sm:text-sm text-[#141414] leading-relaxed">
                    <strong className="font-medium">
                      If a first draft ever arrives late after footage handoff, that video is 100% free and we refund its prorated value immediately.
                    </strong>{' '}
                    Unlimited revisions included.
                  </p>
                </div>

                <div className="bg-[#141414] text-white rounded-[28px] p-6 sm:p-8 shadow-[var(--shadow-nav)] space-y-3">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[10px] uppercase tracking-wider font-medium text-white/90">
                    Real Capacity Cap
                  </span>
                  <h3 className="text-xl sm:text-2xl font-medium text-white tracking-[-0.02em]">
                    Why We Only Onboard 1 Partner a Month
                  </h3>

                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                    Volume agencies sign 20 accounts and pass raw clips to rotating junior freelancers.
                  </p>

                  <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                    <strong className="font-medium text-white">
                      Thomas edits and reviews every deliverable himself before it lands in Frame.io.
                    </strong>{' '}
                    Capping onboarding at 1 new partner per month keeps 48-hour speed and quality consistent.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="bg-white rounded-[24px] p-6 sm:p-7 shadow-[var(--shadow-card)] flex flex-col sm:flex-row items-center justify-between gap-5">
                <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  <div className="flex items-center -space-x-2 shrink-0">
                    <img
                      src="/clients/yoni_smolyar.jpg"
                      alt="Yoni Smolyar"
                      className="w-10 h-10 rounded-full object-cover border-2 border-white"
                    />
                    <img
                      src="/clients/raul_ocana.jpg"
                      alt="Raul Ocana"
                      className="w-10 h-10 rounded-full object-cover border-2 border-white"
                    />
                    <img
                      src="/clients/vlady.jpg"
                      alt="Vlady"
                      className="w-10 h-10 rounded-full object-cover border-2 border-white"
                    />
                    <img
                      src="/clients/eugene_fomin.jpg"
                      alt="Eugene Fomin"
                      className="w-10 h-10 rounded-full object-cover border-2 border-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 text-xs text-[#141414]">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} size={12} fill="currentColor" />
                        ))}
                      </div>
                      <span className="font-medium ml-1">4.9 out of 5.0</span>
                      <span className="text-[#6b6b6b]">from 20+ Founders</span>
                    </div>
                    <p className="text-xs text-[#6b6b6b]">
                      800+ videos shipped for founders, coaches &amp; media teams · Month-to-month, cancel anytime
                    </p>
                  </div>
                </div>

                <a
                  href="/#work"
                  className="w-full sm:w-auto shrink-0 px-5 py-2.5 rounded-full bg-[#efefed] hover:bg-[#141414] hover:text-white text-xs font-medium text-[#141414] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <span>Watch Video Samples</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 5: FAQ                                                               */}
        {/* ========================================================================= */}
        <section className="py-14 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="text-center space-y-1.5">
                <h2 className="text-[28px] sm:text-[38px] font-medium tracking-[-0.03em] text-[#141414]">
                  Frequently asked questions.
                </h2>
                <p className="text-sm text-[#6b6b6b]">
                  Everything you need to know about partnering on the 30-Day Content Engine.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="bg-white rounded-[28px] px-6 sm:px-9 py-2 shadow-[var(--shadow-card)] divide-y divide-[#efefed]">
                {faqs.map((faq, idx) => (
                  <div key={idx}>
                    <button
                      type="button"
                      aria-expanded={openFaq === idx}
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex justify-between items-center py-5 text-left text-[15px] sm:text-base font-medium text-[#141414] hover:opacity-75 transition-opacity cursor-pointer gap-4"
                    >
                      <span>{faq.q}</span>
                      <span
                        className="w-8 h-8 rounded-full bg-[#f3f3f1] text-[#141414] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {openFaq === idx ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === idx && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pr-10 text-sm text-[#6b6b6b] leading-relaxed">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 6: BOOKING CALENDAR                                                  */}
        {/* ========================================================================= */}
        <section id="offer-booking" className="pb-20 pt-4 scroll-mt-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <Reveal>
              <div className="text-center space-y-2 max-w-xl mx-auto">
                <h2 className="text-[28px] sm:text-[38px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.12]">
                  See if your channel is a fit.
                </h2>
                <p className="text-sm text-[#6b6b6b] [text-wrap:balance]">
                  Pick a time below for a 30-minute call with Thomas. We review your channel, map your first 4 episodes, and check availability.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <BookingCalendar />
            </Reveal>
          </div>
        </section>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-[#e6e5e2] bg-[#f3f3f1] py-8 px-6 text-center text-xs text-[#6b6b6b]">
        <div className="max-w-[1040px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/thomas_portrait.jpg"
              alt="Thomas Nguyen"
              className="w-6 h-6 rounded-full object-cover grayscale"
            />
            <span className="text-[#141414] font-medium">Thomas Nguyen</span>
            <a href="/" className="hover:underline transition-colors">
              thomasnguyen.online
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://www.instagram.com/thomasvisualeditor/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white text-[#6b6b6b] hover:text-white hover:bg-[#141414] shadow-[var(--shadow-pill)] transition-colors flex items-center justify-center"
              title="Instagram"
              aria-label="Instagram profile"
            >
              <Instagram size={15} className="sm:w-[14px] sm:h-[14px]" />
            </a>
            <a
              href="https://www.linkedin.com/in/phucxuannguyen/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white text-[#6b6b6b] hover:text-white hover:bg-[#141414] shadow-[var(--shadow-pill)] transition-colors flex items-center justify-center"
              title="LinkedIn"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={15} className="sm:w-[14px] sm:h-[14px]" />
            </a>
            <a
              href="mailto:thomasnguyen.editor@gmail.com"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white text-[#6b6b6b] hover:text-white hover:bg-[#141414] shadow-[var(--shadow-pill)] transition-colors flex items-center justify-center"
              title="Email"
              aria-label="Send email to Thomas Nguyen"
            >
              <Mail size={15} className="sm:w-[14px] sm:h-[14px]" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
