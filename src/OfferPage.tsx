import BookingCalendar from './BookingCalendar';
import { Reveal, RevealWords, ScrollProgressBar } from './Reveal';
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
    <div className="min-h-screen bg-white text-[#1c1917] relative">
      <ScrollProgressBar />

      {/* Skip to Content Link (WCAG 2.2 AA) */}
      <a
        href="#offer-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-black focus:text-white focus:rounded-[4px] focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      {/* STICKY HEADER */}
      <header className="sticky top-0 z-40 w-full bg-white/92 backdrop-blur-md border-b border-[#e7e5e4]">
        <div className="max-w-[1200px] mx-auto h-[68px] px-4 sm:px-6 lg:px-10 flex justify-between items-center gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="/"
              aria-label="Return to Main Portfolio"
              className="w-10 h-10 sm:w-auto sm:h-auto sm:px-2 sm:py-1.5 rounded-[4px] bg-[#f4f3f2] sm:bg-transparent hover:bg-[#e7e5e4] sm:hover:bg-[#f4f3f2] inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#57534e] hover:text-[#1c1917] transition-colors shrink-0 whitespace-nowrap"
              title="Return to Main Portfolio"
            >
              <ArrowLeft size={15} className="sm:w-[13px] sm:h-[13px]" />
              <span className="hidden sm:inline">Portfolio</span>
            </a>

            <div className="w-px h-5 bg-[#e7e5e4] shrink-0" aria-hidden="true" />

            <a href="/" className="flex items-center gap-2.5 group min-w-0">
              <img
                src="/thomas_portrait.jpg"
                alt="Thomas Nguyen"
                className="w-7 h-7 rounded-full object-cover grayscale contrast-110 shrink-0"
              />
              <div className="flex flex-col text-left min-w-0">
                <span className="font-medium text-xs sm:text-sm text-[#1c1917] leading-none whitespace-nowrap">
                  Thomas Nguyen
                </span>
                <span className="text-[10px] text-[#57534e] mt-0.5 whitespace-nowrap">
                  Private Retainer Offer
                </span>
              </div>
            </a>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToCalendar}
              className="px-4 h-10 sm:h-auto sm:py-2 bg-[#1591DC] hover:bg-[#0f7bbd] active:scale-[0.98] text-white text-xs font-medium rounded-[4px] transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <span className="sm:hidden">Book Call</span>
              <span className="hidden sm:inline">Book 30-Min Call</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </header>

      <main id="offer-main" className="relative z-10">
        {/* ========================================================================= */}
        {/* BAND 1: AD-READY HORMOZI HERO (WHITE CANVAS)                              */}
        {/* ========================================================================= */}
        <section className="relative bg-white overflow-hidden pt-14 sm:pt-20 pb-14 sm:pb-20">
          <div className="trakyo-bars-light absolute inset-x-0 top-0 h-[240px] pointer-events-none" aria-hidden="true" />

          <div className="relative max-w-[1040px] mx-auto px-4 sm:px-6 text-center space-y-5">
            <Reveal immediate delay={20} y={8}>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#57534e] font-medium">
                The 30-Day Content Engine
              </div>
            </Reveal>

            <h1 className="text-[26px] sm:text-[42px] lg:text-[52px] font-semibold tracking-[-0.03em] text-[#1c1917] leading-[1.08] max-w-4xl mx-auto">
              <span className="block">
                <RevealWords
                  text="Turn 45 minutes a week"
                  immediate
                  baseDelay={60}
                  stepDelay={30}
                />
              </span>
              <span className="block">
                <RevealWords
                  text="into 16 client-ready videos."
                  immediate
                  baseDelay={210}
                  stepDelay={30}
                />
              </span>
            </h1>

            <Reveal immediate delay={210} y={10}>
              <p className="text-[14px] sm:text-[15px] text-[#78716c] leading-[1.6] max-w-2xl mx-auto font-normal">
                <span className="sm:block">
                  4 YouTube episodes, 12 vertical Reels, and 4 custom thumbnails delivered every month.
                </span>{' '}
                <span className="sm:block">
                  Every first draft lands in 48 hours, or that video is free.
                </span>
              </p>
            </Reveal>

            <Reveal immediate delay={300} y={10}>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={scrollToCalendar}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#1591DC] hover:bg-[#0f7bbd] active:scale-[0.99] text-white text-sm font-medium rounded-[4px] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Book a 30-Min Strategy Call</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  onClick={scrollToValueStack}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-[4px] bg-[#f4f3f2] hover:bg-[#e7e5e4] text-sm font-medium text-[#1c1917] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>See Everything Included</span>
                  <span aria-hidden="true">↓</span>
                </button>
              </div>

              <div className="pt-4 space-y-1.5">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <div className="flex items-center -space-x-2">
                    <img
                      src="/clients/yoni_smolyar.jpg"
                      alt="Yoni Smolyar"
                      className="w-7 h-7 rounded-full object-cover border-2 border-white"
                    />
                    <img
                      src="/clients/raul_ocana.jpg"
                      alt="Raul Ocana"
                      className="w-7 h-7 rounded-full object-cover border-2 border-white"
                    />
                    <img
                      src="/clients/vlady.jpg"
                      alt="Vlady"
                      className="w-7 h-7 rounded-full object-cover border-2 border-white"
                    />
                    <img
                      src="/clients/eugene_fomin.jpg"
                      alt="Eugene Fomin"
                      className="w-7 h-7 rounded-full object-cover border-2 border-white"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#57534e]">
                    <div className="flex items-center gap-0.5 text-[#1c1917]" aria-label="Rated 4.9 out of 5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} size={12} fill="currentColor" />
                      ))}
                    </div>
                    <span>
                      <strong className="text-[#1c1917] font-medium">4.9 out of 5.0</strong> from 20+ Founders
                    </span>
                  </div>
                </div>

                <div className="text-xs text-[#57534e] flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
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
        {/* BAND 2: 3-STEP RHYTHM + UNIFIED COMPARISON TABLE (#f4f3f2 FULL-BLEED)     */}
        {/* ========================================================================= */}
        <section className="bg-[#f4f3f2] py-16 sm:py-22">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-14">
            {/* Effortless 3-Step Rhythm Strip */}
            <Reveal>
              <div className="rounded-[16px] bg-white overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e7e5e4]">
                  <div className="p-6 sm:p-7 text-left space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider text-[#0f7bbd] font-medium">
                      01 · 45 mins/week
                    </div>
                    <h2 className="text-base sm:text-lg font-medium text-[#1c1917] tracking-tight">
                      Record &amp; drop in Drive
                    </h2>
                    <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                      Send rough bullets, film once a week, upload raw clips.
                    </p>
                  </div>

                  <div className="p-6 sm:p-7 text-left space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider text-[#0f7bbd] font-medium">
                      02 · 48-hour turnaround
                    </div>
                    <h2 className="text-base sm:text-lg font-medium text-[#1c1917] tracking-tight">
                      We edit your weekly batch
                    </h2>
                    <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                      1 YouTube episode, 3 vertical Reels, and 2 thumbnail options every week (16 videos/month).
                    </p>
                  </div>

                  <div className="p-6 sm:p-7 text-left space-y-1.5">
                    <div className="text-[11px] uppercase tracking-wider text-[#0f7bbd] font-medium">
                      03 · Unlimited tweaks
                    </div>
                    <h2 className="text-base sm:text-lg font-medium text-[#1c1917] tracking-tight">
                      Review on Frame.io &amp; post
                    </h2>
                    <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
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
                  <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.15] [text-wrap:balance]">
                    Why founders stop juggling freelancers.
                  </h2>
                  <p className="text-sm text-[#57534e] [text-wrap:balance]">
                    Replace three disconnected hires with one senior partner at nearly half the cost.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="rounded-[16px] bg-white overflow-hidden">
                  {/* Desktop 3-Column Table */}
                  <div className="hidden md:block">
                    <div className="grid grid-cols-[200px_1fr_1fr] bg-[#fafaf9] border-b border-[#e7e5e4]">
                      <div className="px-6 py-4 text-[11px] uppercase tracking-wider font-medium text-[#57534e] text-left">
                        Metric
                      </div>
                      <div className="px-6 py-4 text-[11px] uppercase tracking-wider font-medium text-[#57534e] text-left border-l border-[#e7e5e4]">
                        Freelancers &amp; Volume Agencies
                      </div>
                      <div className="px-6 py-4 text-[11px] uppercase tracking-wider font-medium text-[#0f7bbd] text-left border-l border-[#e7e5e4] bg-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#1591DC] shrink-0" aria-hidden="true" />
                        <span>The 30-Day Content Engine</span>
                      </div>
                    </div>

                    <div className="divide-y divide-[#e7e5e4]">
                      {comparisonRows.map((row, idx) => (
                        <div key={idx} className="grid grid-cols-[200px_1fr_1fr] items-center text-left">
                          <div className="px-6 py-4 text-xs font-medium text-[#57534e]">
                            {row.metric}
                          </div>
                          <div className="px-6 py-4 text-sm text-[#57534e] border-l border-[#e7e5e4] bg-[#fafaf9]/60 flex items-center gap-2.5 h-full">
                            <X size={14} className="text-[#991b1b] shrink-0" aria-hidden="true" />
                            <span>{row.oldWay}</span>
                          </div>
                          <div className="px-6 py-4 text-sm font-medium text-[#1c1917] border-l border-[#e7e5e4] bg-white flex items-center gap-2.5 h-full">
                            <Check size={14} className="text-[#1591DC] shrink-0 stroke-[2.2]" aria-hidden="true" />
                            <span>{row.engine}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Compact Stacked Rows */}
                  <div className="md:hidden divide-y divide-[#e7e5e4]">
                    {comparisonRows.map((row, idx) => (
                      <div key={idx} className="p-5 space-y-2.5 text-left">
                        <div className="text-[11px] uppercase tracking-wider font-medium text-[#57534e]">
                          {row.metric}
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex items-start gap-2 text-xs text-[#57534e]">
                            <X size={13} className="text-[#991b1b] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{row.oldWay}</span>
                          </div>
                          <div className="flex items-start gap-2 text-sm font-medium text-[#1c1917]">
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
        {/* BAND 3: HORMOZI VALUE STACK & MATH RECEIPT (WHITE CANVAS)                 */}
        {/* ========================================================================= */}
        <section id="value-stack" className="bg-white py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-10">
            <Reveal>
              <div className="text-center space-y-2.5 max-w-2xl mx-auto">
                <h2 className="text-[28px] sm:text-[38px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.12] [text-wrap:balance]">
                  Everything included every 30 days.
                </h2>
                <p className="text-sm text-[#57534e] [text-wrap:balance]">
                  Compare each deliverable against real standalone market rates so you can see the exact value.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-[16px] overflow-hidden border border-[#e7e5e4] bg-white">
                {/* Top Blue Header Bar */}
                <div className="bg-[#1591DC] text-white px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-[4px] bg-white text-[#1c1917] text-[10px] font-medium uppercase tracking-wider">
                      All-In-One Retainer
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-white">
                      The 30-Day Content Engine
                    </span>
                  </div>
                  <span className="text-xs font-medium text-white/95">
                    16 Videos + 4 Thumbnails Monthly
                  </span>
                </div>

                {/* Itemized Stack Rows */}
                <div className="bg-white divide-y divide-[#e7e5e4] px-6 sm:px-8">
                  {valueStackItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-5 sm:py-6 flex flex-col md:flex-row md:items-start justify-between gap-4"
                    >
                      <div className="space-y-2 max-w-2xl flex-1 text-left">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`px-2 py-0.5 rounded-[4px] text-[10px] font-medium uppercase tracking-wider ${
                              item.isCore
                                ? 'bg-[#1591DC] text-white'
                                : 'bg-[#1591DC]/10 text-[#0f7bbd]'
                            }`}
                          >
                            {item.tag}
                          </span>
                          <span className="text-xs text-[#57534e] font-medium">
                            {item.meta}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg font-medium text-[#1c1917] tracking-tight">
                          {item.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                          {item.outcome}
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-0.5">
                          {item.bullets.map((b, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2 text-xs text-[#1c1917]">
                              <Check size={14} className="text-[#1591DC] shrink-0 mt-0.5 stroke-[2]" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="shrink-0 flex md:flex-col items-baseline md:items-end justify-between md:justify-start gap-1.5 pt-3 md:pt-0 md:text-right border-t md:border-t-0 border-[#f4f3f2]">
                        <span
                          className={`text-base sm:text-lg font-medium tabular-nums ${
                            item.isCore ? 'text-[#1c1917]' : 'text-[#78716c] line-through'
                          }`}
                        >
                          {item.value}
                        </span>
                        <span
                          className={`text-[11px] font-medium ${
                            item.isCore ? 'text-[#57534e]' : 'text-[#0f7bbd]'
                          }`}
                        >
                          {item.valueNote}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Investment Summary Footer */}
                <div className="bg-[#f4f3f2] px-6 sm:px-8 py-6 sm:py-8 border-t border-[#e7e5e4]">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div className="space-y-2.5 text-left">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs sm:text-sm text-[#57534e]">
                          Total standalone market value:
                        </span>
                        <span className="text-base font-medium text-[#78716c] line-through tabular-nums">
                          $4,500 / month
                        </span>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="text-xs uppercase tracking-wider text-[#57534e] font-medium">
                          Your monthly investment:
                        </span>
                        <span className="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                          <span className="text-4xl sm:text-5xl font-medium text-[#1c1917] tracking-[-0.03em] tabular-nums">
                            $2,500
                          </span>
                          <span className="text-sm text-[#57534e]">/ month</span>
                        </span>
                      </div>

                      <div className="space-y-0.5 pt-0.5">
                        <p className="text-xs sm:text-sm font-medium text-[#0f7bbd]">
                          Save $2,000 every month · Only $156 per finished video
                        </p>
                        <p className="text-xs text-[#57534e]">
                          Half the cost of one full-time editor ($5,000+/mo), with zero hiring or training.
                        </p>
                      </div>
                    </div>

                    <div className="w-full md:w-auto flex flex-col items-stretch md:items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={scrollToCalendar}
                        className="w-full md:w-auto px-7 py-3.5 rounded-[4px] bg-[#1591DC] hover:bg-[#0f7bbd] active:scale-[0.99] text-white text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Book a 30-Min Strategy Call</span>
                        <ArrowRight size={15} />
                      </button>
                      <span className="text-[11px] text-[#57534e] text-center md:text-right">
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
        {/* BAND 4: GUARANTEE + HONEST SCARCITY + PROOF STRIP (#f4f3f2 BAND)          */}
        {/* ========================================================================= */}
        <section className="bg-[#f4f3f2] py-16 sm:py-22">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-6">
            <Reveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
                <div className="bg-white rounded-[16px] p-6 sm:p-8 space-y-3">
                  <div className="text-[10px] uppercase tracking-wider font-medium text-[#0f7bbd]">
                    Risk Reversal
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[#1c1917] tracking-tight">
                    The 48-Hour On-Time Guarantee
                  </h3>

                  <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed">
                    Missed deadlines kill channel momentum. Every scheduled video lands in your Frame.io workspace within 48 hours of footage handoff.
                  </p>

                  <p className="text-xs sm:text-sm text-[#1c1917] leading-relaxed">
                    <strong className="font-medium">
                      If a first draft ever arrives late after footage handoff, that video is 100% free and we refund its prorated value immediately.
                    </strong>{' '}
                    Unlimited revisions included.
                  </p>
                </div>

                <div className="bg-[#1c1917] text-white rounded-[16px] p-6 sm:p-8 space-y-3">
                  <div className="text-[10px] uppercase tracking-wider font-medium text-[#60a5fa]">
                    Real Capacity Cap
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                    Why We Only Onboard 1 Partner a Month
                  </h3>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    Volume agencies sign 20 accounts and pass raw clips to rotating junior freelancers.
                  </p>

                  <p className="text-xs sm:text-sm text-neutral-100 leading-relaxed">
                    <strong className="font-medium text-white">
                      Thomas personally leads your creative direction, editing workflow, and final QA on every deliverable.
                    </strong>{' '}
                    Capping onboarding at 1 new partner per month keeps 48-hour speed and senior quality intact.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="bg-white rounded-[16px] p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5">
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
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 text-xs text-[#1c1917]">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} size={12} fill="currentColor" />
                        ))}
                      </div>
                      <span className="font-medium ml-1">4.9 out of 5.0</span>
                      <span className="text-[#57534e]">from 20+ Founders</span>
                    </div>
                    <p className="text-xs text-[#57534e]">
                      800+ videos shipped for founders, coaches &amp; media teams · Month-to-month, cancel anytime
                    </p>
                  </div>
                </div>

                <a
                  href="/#work"
                  className="w-full sm:w-auto shrink-0 px-5 py-2.5 rounded-[4px] bg-[#f4f3f2] hover:bg-[#e7e5e4] text-xs font-medium text-[#1c1917] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <span>Watch Video Samples</span>
                  <ArrowUpRight size={13} className="text-[#57534e]" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 5: UNBOXED HAIRLINE FAQ (WHITE CANVAS)                               */}
        {/* ========================================================================= */}
        <section className="bg-white py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="text-center space-y-1.5">
                <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-[#1c1917]">
                  Frequently asked questions.
                </h2>
                <p className="text-sm text-[#57534e]">
                  Everything you need to know about partnering on the 30-Day Content Engine.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="divide-y divide-[#e7e5e4] border-y border-[#e7e5e4]">
                {faqs.map((faq, idx) => (
                  <div key={idx}>
                    <button
                      type="button"
                      aria-expanded={openFaq === idx}
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex justify-between items-center py-5 text-left text-[15px] sm:text-base font-medium text-[#1c1917] hover:opacity-75 transition-opacity cursor-pointer gap-4"
                    >
                      <span>{faq.q}</span>
                      <span className="text-[#1c1917] shrink-0" aria-hidden="true">
                        {openFaq === idx ? <Minus size={15} /> : <Plus size={15} />}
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
                          <div className="pb-5 pr-8 text-sm text-[#57534e] leading-relaxed">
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
        {/* BAND 6: BOOKING CALENDAR (WHITE CANVAS)                                   */}
        {/* ========================================================================= */}
        <section id="offer-booking" className="bg-white pb-20 pt-4 scroll-mt-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <Reveal>
              <div className="text-center space-y-2 max-w-xl mx-auto">
                <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.12]">
                  See if your channel is a fit.
                </h2>
                <p className="text-sm text-[#57534e] [text-wrap:balance]">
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
      <footer className="border-t border-[#e7e5e4] bg-white py-8 px-6 text-center text-xs text-[#57534e]">
        <div className="max-w-[1040px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/thomas_portrait.jpg"
              alt="Thomas Nguyen"
              className="w-5 h-5 rounded-full object-cover grayscale"
            />
            <span className="text-[#1c1917] font-medium">Thomas Nguyen</span>
            <a href="/" className="hover:text-[#1c1917] transition-colors">
              thomasnguyen.online
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://www.instagram.com/thomasvisualeditor/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-8 sm:h-8 rounded-[4px] bg-[#f4f3f2] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e7e5e4] transition-colors flex items-center justify-center"
              title="Instagram"
              aria-label="Instagram profile"
            >
              <Instagram size={15} className="sm:w-[14px] sm:h-[14px]" />
            </a>
            <a
              href="https://www.linkedin.com/in/phucxuannguyen/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-8 sm:h-8 rounded-[4px] bg-[#f4f3f2] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e7e5e4] transition-colors flex items-center justify-center"
              title="LinkedIn"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={15} className="sm:w-[14px] sm:h-[14px]" />
            </a>
            <a
              href="mailto:thomasnguyen.editor@gmail.com"
              className="w-10 h-10 sm:w-8 sm:h-8 rounded-[4px] bg-[#f4f3f2] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e7e5e4] transition-colors flex items-center justify-center"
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
