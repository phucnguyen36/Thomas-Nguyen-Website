import React, { useState, useEffect } from 'react';
import {
  Clock,
  Video,
  ArrowUpRight,
  ShieldCheck,
  Maximize2
} from 'lucide-react';

interface BookingCalendarProps {
  className?: string;
}

export default function BookingCalendar({ className = '' }: BookingCalendarProps) {
  const [isLoading, setIsLoading] = useState(true);
  const calendlyUrl =
    'https://calendly.com/thomasvisualeditor/30min?embed_domain=thomasnguyen.online&embed_type=Inline&hide_event_type_details=1&hide_gdpr_banner=1';
  const directCalendlyLink = 'https://calendly.com/thomasvisualeditor/30min';

  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (
        e.data &&
        e.data.event &&
        typeof e.data.event === 'string' &&
        e.data.event.indexOf('calendly') !== -1
      ) {
        setIsLoading(false);
      }
    };

    window.addEventListener('message', handleMessage);
    const timer = setTimeout(() => setIsLoading(false), 2000);

    return () => {
      window.removeEventListener('message', handleMessage);
      clearTimeout(timer);
    };
  }, []);

  const openCalendlyPopup = () => {
    if (typeof (window as any).Calendly !== 'undefined') {
      (window as any).Calendly.initPopupWidget({ url: directCalendlyLink });
    } else {
      window.open(directCalendlyLink, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className={`w-full max-w-4xl mx-auto bg-white border border-[#e7e5e4] rounded-[16px] overflow-hidden ${className}`}
    >
      {/* 1. Host & Call Details Header */}
      <div className="p-4 sm:p-5 border-b border-[#e7e5e4] bg-[#fafaf9] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative shrink-0">
            <img
              src="/thomas_portrait.jpg"
              alt="Thomas Nguyen"
              className="w-11 h-11 rounded-full object-cover grayscale contrast-110"
            />
            <span
              className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-600 ring-2 ring-[#fafaf9]"
              title="Available for onboarding"
            />
          </div>
          <div className="space-y-0.5 text-left">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="text-sm sm:text-base font-medium text-[#1c1917] tracking-tight">
                Thomas Nguyen
              </span>
              <span className="text-xs text-[#57534e]">· Lead Editor &amp; Creative Director</span>
            </div>
            <p className="text-xs text-[#57534e]">
              30-Minute Channel Strategy Call · 1-on-1 via Google Meet
            </p>
          </div>
        </div>

        {/* Quick Meta Indicators */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534e]">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] bg-[#f4f3f2] text-[#1c1917] font-medium">
            <Clock size={12} className="text-[#57534e]" />
            <span>30 Mins</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] bg-[#f4f3f2] text-[#1c1917] font-medium">
            <Video size={12} className="text-[#57534e]" />
            <span>Google Meet</span>
          </div>
          <button
            onClick={openCalendlyPopup}
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] bg-[#f4f3f2] hover:bg-[#e7e5e4] active:scale-[0.98] text-[#1c1917] font-medium transition-all cursor-pointer text-xs"
            title="Expand into full-screen modal"
          >
            <Maximize2 size={11} className="text-[#57534e]" />
            <span>Popup</span>
          </button>
        </div>
      </div>

      {/* 2. Real Calendly Live Booking Scheduler */}
      <div className="relative bg-white min-h-[660px] sm:min-h-[700px] w-full">
        {isLoading && (
          <div
            className="absolute inset-0 bg-[#fafaf9] z-10 flex flex-col items-center justify-center gap-3 text-[#1c1917]"
            role="status"
            aria-live="polite"
          >
            <div className="w-7 h-7 border-2 border-[#e7e5e4] border-t-[#1c1917] rounded-full animate-spin" />
            <span className="text-xs font-medium text-[#57534e]">
              Connecting to live calendar availability...
            </span>
          </div>
        )}
        <iframe
          src={calendlyUrl}
          title="Direct Calendly Booking with Thomas Nguyen"
          className="w-full h-[660px] sm:h-[700px] border-0"
          onLoad={() => setIsLoading(false)}
        />
      </div>

      {/* 3. Footer Trust & Direct Link Bar */}
      <div className="px-5 py-3.5 bg-[#fafaf9] border-t border-[#e7e5e4] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-[#57534e]">
        <div className="flex items-center gap-2">
          <ShieldCheck size={14} className="text-[#1c1917] shrink-0" />
          <span>100% Free Consultation · Real-time Calendar Sync · Instant Google Meet invite</span>
        </div>
        <a
          href={directCalendlyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#1c1917] hover:underline transition-colors font-medium shrink-0"
        >
          <span>Open in Calendly Tab</span>
          <ArrowUpRight size={13} className="text-[#57534e]" />
        </a>
      </div>
    </div>
  );
}
