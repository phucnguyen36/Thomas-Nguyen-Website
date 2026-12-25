import BookingCalendar from './BookingCalendar';
import { Reveal, RevealWords, ScrollProgressBar } from './Reveal';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Play,
  Zap,
  Minus,
  Plus,
  Instagram,
  CheckCircle2,
  Star,
  StarHalf,
  Send,
  Check,
  Mail,
  Linkedin,
  Facebook,
  Loader2,
  LayoutGrid,
  X,
  Menu,
  AlertCircle,
  Clock,
  ShieldCheck
} from 'lucide-react';

const XLogo = ({ size = 12 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export interface ShowcaseVideoItem {
  id: string;
  vimeoId?: string;
  videoSrc?: string;
  category: 'saas' | 'vsl' | 'reels';
  aspect: '9:16' | '16:9';
  formatLabel: string;
  tag: string;
  title: string;
  author: string;
  authorRole: string;
  company: string;
  metric: string;
  thumbnail: string;
  avatar: string;
}

export default function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [bookingTab, setBookingTab] = useState<'calendly' | 'form'>('calendly');
  const [showAllVideos, setShowAllVideos] = useState(false);
  const [showAllLongForm, setShowAllLongForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');
  const [formatFilter, setFormatFilter] = useState<'all' | 'saas' | 'vsl' | 'reels'>('all');
  const [lightboxVideo, setLightboxVideo] = useState<ShowcaseVideoItem | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [videoType, setVideoType] = useState('The 30-Day Content Engine');
  const [budgetRange, setBudgetRange] = useState('$2,500/mo (Full Retainer)');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const calendlyBookingUrl = 'https://calendly.com/thomasvisualeditor/30min';

  const trackMetaEvent = (eventName: string, params?: Record<string, unknown>) => {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      if (params) {
        (window as any).fbq('trackCustom', eventName, params);
      } else {
        (window as any).fbq('track', eventName);
      }
    }
  };

  const handleOfferRedirect = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    trackMetaEvent('ViewContent', { content_name: '30-Day Content Engine Offer' });
    setLightboxVideo(null);
    setMobileMenuOpen(false);
    window.history.pushState({}, '', '/offer');
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCalendlyRedirect = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    trackMetaEvent('Schedule');
    setLightboxVideo(null);
    setMobileMenuOpen(false);
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
      setBookingTab('calendly');
    } else {
      window.open(calendlyBookingUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    if (!trimmedName || !trimmedEmail) {
      setFormError('Please enter both your name and email address.');
      return;
    }

    setIsSubmitting(true);
    trackMetaEvent('Lead', { budget: budgetRange, type: videoType });
    try {
      const response = await fetch('https://formsubmit.co/ajax/thomasnguyen.editor@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          Name: trimmedName,
          Email: trimmedEmail,
          'Video Type': videoType,
          'Budget Range': budgetRange,
          'Vision & Notes': formData.message || 'No additional notes provided.',
          _subject: `New Project Inquiry from ${trimmedName} (${budgetRange})`,
          _captcha: 'false',
          _template: 'table'
        })
      });

      if (response.ok) {
        setFormData({ name: '', email: '', message: '' });
        setFormSubmitted(true);
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      window.location.href = `mailto:thomasnguyen.editor@gmail.com?subject=Project Inquiry from ${encodeURIComponent(trimmedName)}&body=Name: ${encodeURIComponent(trimmedName)}%0D%0AEmail: ${encodeURIComponent(trimmedEmail)}%0D%0AType: ${encodeURIComponent(videoType)}%0D%0ABudget: ${encodeURIComponent(budgetRange)}%0D%0ANotes: ${encodeURIComponent(formData.message)}`;
      setFormSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const showcaseVideos: ShowcaseVideoItem[] = [
    // SHORT FORM REELS (9:16) — Featured First
    {
      id: 'reel-09',
      vimeoId: '1234323872',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '01 · App Retention',
      title: 'Visual Pacing & Viral Retention',
      author: 'The Brainrot App',
      authorRole: 'Consumer Tech App',
      company: 'THE BRAINROT APP',
      metric: '+1.2M Organic App Views',
      thumbnail: '/thumbnails/1234323872.jpg',
      avatar: '/clients/yoni_smolyar.jpg'
    },
    {
      id: 'reel-10',
      vimeoId: '1234323843',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '02 · Direct Response',
      title: 'High Energy Direct Response Cut',
      author: 'Fitness Hibrido',
      authorRole: 'Fitness Brand & Coaching',
      company: 'FITNESS HIBRIDO',
      metric: '1.4M Organic Reach',
      thumbnail: '/thumbnails/1234323843.jpg',
      avatar: '/clients/raul_ocana.jpg'
    },
    {
      id: 'reel-01',
      vimeoId: '1229475646',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '03 · Conversion',
      title: 'High Energy Conversion Cuts',
      author: 'Via Masi',
      authorRole: 'Creator & Agency Founder',
      company: 'VIAMASI MEDIA',
      metric: '+210% Inbound Inbox',
      thumbnail: '/thumbnails/1229475646.jpg',
      avatar: '/clients/via_masi.jpg'
    },
    {
      id: 'reel-03',
      vimeoId: '1229475645',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '04 · Hook Engine',
      title: 'Visual Hook & Retention Architecture',
      author: 'Online Coach & Creator',
      authorRole: 'Fitness & Lifestyle Founder',
      company: 'COACHING ECOSYSTEM',
      metric: '+195% Watch Time',
      thumbnail: '/thumbnails/1229475645.jpg',
      avatar: '/clients/vlady.jpg'
    },
    {
      id: 'reel-04',
      vimeoId: '1229475642',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '05 · Kinetic Pacing',
      title: 'Dynamic Pattern Interrupt & Motion',
      author: 'Executive Brand',
      authorRole: 'Venture Advisor & Founder',
      company: 'GROWTH SYSTEMS',
      metric: '3.8x Engagement Lift',
      thumbnail: '/thumbnails/1229475642.jpg',
      avatar: '/clients/raul_ocana.jpg'
    },
    {
      id: 'reel-02',
      vimeoId: '1212585180',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '06 · Pacing',
      title: 'Motion Pacing & Dynamic Cuts',
      author: 'Vlady',
      authorRole: 'Digital Course Creator & Brand',
      company: 'VLADY OFFICIAL',
      metric: '3.2x Product Sales',
      thumbnail: '/thumbnails/1212585180.jpg',
      avatar: '/clients/vlady.jpg'
    },
    {
      id: 'reel-05',
      vimeoId: '1212585217',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '07 · Branding',
      title: 'Brand Identity & Aesthetics',
      author: 'CreateMore',
      authorRole: 'Creative Agency & Studio',
      company: 'CREATEMORE',
      metric: '84% 5S Retention',
      thumbnail: '/thumbnails/1212585217.jpg',
      avatar: '/clients/bryce_haddock.jpg'
    },
    {
      id: 'reel-06',
      vimeoId: '1212585328',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '08 · Storytelling',
      title: 'Cinematic Visual Storytelling',
      author: 'Kaleemix',
      authorRole: 'B2B Media Agency Founder',
      company: 'KALEEMIX MEDIA',
      metric: '1.8M Monthly Views',
      thumbnail: '/thumbnails/1212585328.jpg',
      avatar: '/clients/kaleemix.jpg'
    },
    {
      id: 'reel-07',
      vimeoId: '1190211907',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '09 · Retention',
      title: 'Hook Mechanics & SFX Architecture',
      author: 'Raul Ocana',
      authorRole: 'Commercial Producer',
      company: 'CREATIVE PRODUCTION',
      metric: '1.4M Organic Reach',
      thumbnail: '/thumbnails/1190211907.jpg',
      avatar: '/clients/raul_ocana.jpg'
    },
    {
      id: 'reel-08',
      vimeoId: '1185563238',
      category: 'reels',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '10 · Color Grade',
      title: 'Rec.709 Studio Color Calibration',
      author: 'Chali Weerakkody',
      authorRole: 'Founder, Editoz Club',
      company: 'EDITOZ CLUB',
      metric: '2.4x Brand Authority',
      thumbnail: '/thumbnails/1185563238.jpg',
      avatar: '/clients/chali_weerakkody.jpg'
    },

    // SAAS & PRODUCT MOTION (16:9)
    {
      id: 'wide-07',
      videoSrc: '/videos/vardum-teaser.mp4',
      category: 'saas',
      aspect: '16:9',
      formatLabel: 'SaaS Product Launch 16:9',
      tag: '11 · SaaS Motion 16:9',
      title: 'SaaS Product Launch Teaser & UI Motion',
      author: 'Vardum',
      authorRole: 'Private AI Hardware & App',
      company: 'VARDUM',
      metric: '16:9 Product Launch',
      thumbnail: '/thumbnails/vardum-teaser.jpg',
      avatar: '/thomas_portrait.jpg'
    },
    {
      id: 'wide-03',
      vimeoId: '1252321656',
      category: 'saas',
      aspect: '16:9',
      formatLabel: 'SaaS Motion 16:9',
      tag: '12 · SaaS Motion 16:9',
      title: 'Brand Motion & Visual Hook',
      author: 'Checkmate',
      authorRole: 'Restaurant Tech SaaS',
      company: 'CHECKMATE',
      metric: '16:9 SaaS Motion',
      thumbnail: '/thumbnails/1252321656.jpg',
      avatar: '/thomas_portrait.jpg'
    },
    {
      id: 'wide-05',
      vimeoId: '1252321395',
      category: 'saas',
      aspect: '16:9',
      formatLabel: 'SaaS Motion 16:9',
      tag: '13 · SaaS UI 16:9',
      title: 'Commercial Motion Sequence',
      author: 'Checkmate',
      authorRole: 'Restaurant Tech SaaS',
      company: 'CHECKMATE',
      metric: '16:9 Product UI Cut',
      thumbnail: '/thumbnails/1252321395.jpg',
      avatar: '/thomas_portrait.jpg'
    },
    {
      id: 'wide-06',
      vimeoId: '1252322083',
      category: 'saas',
      aspect: '16:9',
      formatLabel: 'Product Launch 16:9',
      tag: '14 · Product Motion 16:9',
      title: 'Product Launch & Motion Edit',
      author: 'Revvy',
      authorRole: 'Product Brand',
      company: 'REVVY',
      metric: '16:9 Product Showcase',
      thumbnail: '/thumbnails/1252322083.jpg',
      avatar: '/thomas_portrait.jpg'
    },

    // VSL & YOUTUBE (16:9)
    {
      id: 'wide-04',
      vimeoId: '1252321419',
      category: 'vsl',
      aspect: '16:9',
      formatLabel: 'YouTube Long-Form 16:9',
      tag: '15 · YouTube Intro 16:9',
      title: 'YouTube Long-Form Intro & Retention Hook',
      author: 'Long-Form Showcase',
      authorRole: 'YouTube Retention Edit',
      company: 'THOMAS NGUYEN STUDIO',
      metric: '16:9 Narrative Intro',
      thumbnail: '/thumbnails/1252321419.jpg',
      avatar: '/thomas_portrait.jpg'
    },
    {
      id: 'wide-01',
      vimeoId: '1234323889',
      category: 'vsl',
      aspect: '16:9',
      formatLabel: 'VSL 16:9',
      tag: '16 · VSL 16:9',
      title: 'Commercial Brand Narrative & Motion Systems',
      author: 'Northbound Media',
      authorRole: 'Growth Marketing Agency',
      company: 'NORTHBOUND MEDIA',
      metric: '+340% Pipeline Calls',
      thumbnail: '/thumbnails/1234323889.jpg',
      avatar: '/clients/bryce_haddock.jpg'
    },
    {
      id: 'wide-02',
      vimeoId: '1234323845',
      category: 'vsl',
      aspect: '16:9',
      formatLabel: 'VSL Direct Response 16:9',
      tag: '17 · High Ticket VSL',
      title: 'High Ticket VSL Architecture & Editorial',
      author: 'Eugene Fomin',
      authorRole: 'Founder, Booster.LLC',
      company: 'BOOSTER.LLC',
      metric: '4.5x Organic Views',
      thumbnail: '/thumbnails/1234323845.jpg',
      avatar: '/clients/eugene_fomin.jpg'
    }
  ];

  const allVertical = showcaseVideos.filter((v) => v.aspect === '9:16');
  const allHorizontal = showcaseVideos.filter((v) => v.aspect === '16:9');
  const row1List = [
    allVertical[0],
    allHorizontal[0],
    allVertical[2],
    allVertical[4],
    allHorizontal[2],
    allVertical[6],
    allHorizontal[4],
    allVertical[8],
    allHorizontal[6]
  ].filter(Boolean);

  const row2List = [
    allVertical[1],
    allHorizontal[1],
    allVertical[3],
    allVertical[5],
    allHorizontal[3],
    allVertical[7],
    allHorizontal[5],
    allVertical[9]
  ].filter(Boolean);

  const row1Cycle = [...row1List, ...row1List];
  const row2Cycle = [...row2List, ...row2List];
  const row1Videos = [...row1Cycle, ...row1Cycle];
  const row2Videos = [...row2Cycle, ...row2Cycle];

  const clientReviews = [
    {
      name: 'Yoni Smolyar',
      handle: '@yoniman.mp4',
      role: 'Founder, The Brainrot App',
      avatar: '/clients/yoni_smolyar.jpg',
      metric: 'App Downloads Spiked',
      comment:
        'Dumped raw product demos on Drive and Thomas turned them into hooks that genuinely stopped people from scrolling. Our app downloads spiked within the first week of posting the new series. He just gets short-form pacing.',
      stars: 5,
      location: 'United States'
    },
    {
      name: 'Raul Ocana',
      handle: '@raulteentrena',
      role: 'Fitness Coach & Personal Brand',
      avatar: '/clients/raul_ocana.jpg',
      metric: 'Verified 48h Delivery',
      comment:
        'My retention graph on Instagram Reels completely changed after Thomas took over the editing. He finds the right b-roll without me having to script every second. 48 hour delivery is real.',
      stars: 4.5,
      location: 'Spain'
    },
    {
      name: 'Vlady',
      handle: '@vladyography',
      role: 'Filmmaker & Content Creator',
      avatar: '/clients/vlady.jpg',
      metric: 'Sold Out Cohort',
      comment:
        "As a creator myself I'm very picky with audio leveling and color grade. Thomas surprised me with the first draft quality. Helped us sell out our digital cohort without running paid ads.",
      stars: 4.5,
      location: 'Global'
    },
    {
      name: 'Eugene Fomin',
      handle: '@fomineugeneofficial',
      role: 'Founder, Booster.LLC',
      avatar: '/clients/eugene_fomin.jpg',
      metric: 'Zero Hand-Holding',
      comment:
        "Solid sound design and rhythm. What impressed me most was how quickly he understood our audience tone. Didn't have to explain basic concepts twice. Easily our best freelance hire this year.",
      stars: 5,
      location: 'Global'
    },
    {
      name: 'Bryce Haddock',
      handle: '@northboundmedia',
      role: 'Founder, Northbound Media',
      avatar: '/clients/bryce_haddock.jpg',
      metric: 'Faster Inbound Calls',
      comment:
        "Turnaround is fast and he doesn't need constant hand-holding on revisions. We tested his cuts against our old agency reels and inbound calls picked up almost immediately. Minor caption tweaks on V1, but V2 was perfect.",
      stars: 4.5,
      location: 'United States'
    },
    {
      name: 'James Masi',
      handle: '@via.masi',
      role: 'Founder, Via Masi Productions',
      avatar: '/clients/via_masi.jpg',
      metric: 'Dozens of Hours Saved',
      comment:
        'Honestly one of the few editors who understands story flow instead of just spamming flashy zooms. Sent him a batch of raw talking head clips and every single hook felt intentional. Saved our team dozens of hours.',
      stars: 5,
      location: 'United States'
    },
    {
      name: 'Chali Weerakkody',
      handle: '@editozclub',
      role: 'Founder, Editoz Club',
      avatar: '/clients/chali_weerakkody.jpg',
      metric: '2x Comments & Reach',
      comment:
        'No template slop or recycled presets. Custom motion elements and clean sound effects that match the brand identity. Engagement and comments doubled on our recent series.',
      stars: 4.5,
      location: 'United Kingdom'
    },
    {
      name: 'Kaleem Iqbal Hashmi',
      handle: '@kaleemix',
      role: 'Founder, Kaleemix Media',
      avatar: '/clients/kaleemix.jpg',
      metric: 'Client-Requested Cuts',
      comment:
        'Thomas has great creative instincts. He knows when to let a moment breathe and when to speed up the cut. Our clients constantly ask who edits our social clips. Super communicative on Slack too.',
      stars: 5,
      location: 'United Kingdom'
    }
  ];

  const creatorPillsRow = [...clientReviews, ...clientReviews];

  const brandList = [
    {
      name: 'Fitness Hibrido',
      src: '/brands/fitness_hibrido_white.png',
      href: 'https://fitnesshibrido.com/',
      hClass: 'h-5 sm:h-6'
    },
    {
      name: 'Wizlo',
      src: '/brands/wizlo_white.svg',
      href: 'https://www.wizlo.com/',
      hClass: 'h-5 sm:h-6'
    },
    {
      name: 'SaaS Navigator',
      src: '/brands/saas_navigator_white.png',
      href: 'https://saasnavigator.io/',
      hClass: 'h-5 sm:h-6'
    },
    {
      name: 'The Brainrot App',
      src: '/brands/brainrot_white.svg',
      href: 'https://thebrainrotapp.com/',
      hClass: 'h-4 sm:h-5'
    },
    {
      name: 'Checkmate',
      src: '/brands/checkmate_white.svg',
      href: 'https://www.itsacheckmate.com/',
      hClass: 'h-5 sm:h-6'
    },
    {
      name: 'Via Masi',
      src: '/brands/viamasi_white.svg',
      href: 'https://www.viamasi.com/',
      hClass: 'h-3.5 sm:h-4.5'
    },
    {
      name: 'Northbound Media',
      src: '/brands/northbound_media_white.png',
      href: 'https://goingnorthbound.com/',
      hClass: 'h-4.5 sm:h-5.5'
    },
    {
      name: 'Kaleemix Media',
      src: '/brands/kaleemix_white.png',
      href: 'https://kaleemix.com/',
      hClass: 'h-4 sm:h-5'
    },
    {
      name: 'CreateMore',
      src: '/brands/createmore_white.png',
      href: 'https://www.createmore.us/',
      hClass: 'h-5 sm:h-6'
    },
    {
      name: 'Editoz Club',
      src: '/brands/editoz_club_white.png',
      href: 'https://editozclub.com/',
      hClass: 'h-4 sm:h-5'
    }
  ];

  const brandLogosRow = [...brandList, ...brandList];

  const checkScrollState = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

      const card = carouselRef.current.querySelector('[data-review-card]') as HTMLElement;
      if (card) {
        const step = card.offsetWidth + 24;
        const idx = Math.round(scrollLeft / step);
        setActiveSlideIndex(Math.min(idx, clientReviews.length - 1));
      }
    }
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const card = carouselRef.current.querySelector('[data-review-card]') as HTMLElement;
      const step = card ? card.offsetWidth + 24 : 380;
      carouselRef.current.scrollBy({
        left: direction === 'left' ? -step : step,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (el) {
      el.addEventListener('scroll', checkScrollState, { passive: true });
      window.addEventListener('resize', checkScrollState);
      checkScrollState();
      return () => {
        el.removeEventListener('scroll', checkScrollState);
        window.removeEventListener('resize', checkScrollState);
      };
    }
  }, []);

  const filteredVideos =
    formatFilter === 'all'
      ? showcaseVideos
      : showcaseVideos.filter((v) => v.category === formatFilter);

  const saasCount = showcaseVideos.filter((v) => v.category === 'saas').length;
  const vslCount = showcaseVideos.filter((v) => v.category === 'vsl').length;
  const reelsCount = showcaseVideos.filter((v) => v.category === 'reels').length;
  const isDefaultAllGrid = formatFilter === 'all';
  const saasVideos = filteredVideos.filter((v) => v.category === 'saas');
  const vslVideos = filteredVideos.filter((v) => v.category === 'vsl');
  const verticalVideos = filteredVideos.filter((v) => v.category === 'reels');
  const displayedVerticalVideos = showAllVideos ? verticalVideos : verticalVideos.slice(0, 4);
  const featuredLongFormIds = ['wide-05', 'wide-06', 'wide-04', 'wide-01'];
  const allLongFormVideos = [...saasVideos, ...vslVideos];
  const featuredLongFormVideos = featuredLongFormIds
    .map((id) => allLongFormVideos.find((v) => v.id === id))
    .filter((v): v is ShowcaseVideoItem => Boolean(v));
  const displayedLongFormVideos = showAllLongForm
    ? [
        ...featuredLongFormVideos,
        ...allLongFormVideos.filter((v) => !featuredLongFormIds.includes(v.id))
      ]
    : featuredLongFormVideos;
  const lightboxPool = filteredVideos.length > 0 ? filteredVideos : showcaseVideos;
  const lightboxIndex = lightboxVideo
    ? lightboxPool.findIndex((v) => v.id === lightboxVideo.id)
    : -1;

  useEffect(() => {
    if (!lightboxVideo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxVideo(null);
      } else if (e.key === 'ArrowRight') {
        const idx = lightboxPool.findIndex((v) => v.id === lightboxVideo.id);
        const cur = idx >= 0 ? idx : 0;
        const nextIdx = (cur + 1) % lightboxPool.length;
        setLightboxVideo(lightboxPool[nextIdx]);
      } else if (e.key === 'ArrowLeft') {
        const idx = lightboxPool.findIndex((v) => v.id === lightboxVideo.id);
        const cur = idx >= 0 ? idx : 0;
        const prevIdx = (cur - 1 + lightboxPool.length) % lightboxPool.length;
        setLightboxVideo(lightboxPool[prevIdx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxVideo, lightboxPool]);

  const faqs = [
    {
      q: 'What makes your editing different from standard freelance editors?',
      a: 'Most freelance editors trim clips and drop in generic CapCut templates. You work directly with Thomas as your lead editor and creative director. We review your opening hook before you film, build custom After Effects motion, mix clean audio, and pace every cut to hold viewer attention.'
    },
    {
      q: 'How does the 48-Hour On-Time Guarantee work?',
      a: 'We lock in your weekly upload schedule during onboarding. Every scheduled first draft lands in your Frame.io workspace within 48 hours of receiving your raw footage. If a draft ever arrives late, that video is 100% free and we refund its prorated value immediately.'
    },
    {
      q: 'How fast is the delivery turnaround?',
      a: 'Every scheduled first draft lands within 48 hours of footage handoff. Once you leave timestamped notes on Frame.io, revisions turn around quickly so you never miss an upload day.'
    },
    {
      q: 'How do we collaborate and send footage?',
      a: 'We set up a dedicated Frame.io project workspace and shared Google Drive or Dropbox for you. You drop in your raw files, and you can leave frame accurate timestamp feedback directly on the video.'
    },
    {
      q: 'What if I need changes on the video?',
      a: 'We offer unlimited revisions inside Frame.io until you are completely happy with the pacing, visuals, and final cut.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We support international bank transfers, Wise, Stripe, and PayPal with formal invoices provided.'
    }
  ];

  const howItWorksColumns = [
    {
      step: '01',
      title: '1. Film 45 mins & drop in Drive',
      description:
        'Before you hit record, we tighten your opening hook so viewers stay past 3 seconds. Film once a week and drop the raw clips in your shared Drive.',
      stageLabel: 'Step 01 · Your side',
      stageMeta: '45 min / week',
      rows: [
        { label: 'Send rough topic ideas', status: '5 mins' },
        { label: 'We sharpen your 3-sec hook', status: 'Before filming' },
        { label: 'Record & upload raw clips', status: 'Google Drive' }
      ]
    },
    {
      step: '02',
      title: '2. We edit & package everything',
      description:
        'From that one recording, we deliver 1 polished YouTube video, 3 vertical Reels, and custom thumbnails. First draft lands within 48 hours.',
      stageLabel: 'Step 02 · Studio',
      stageMeta: '48 hours',
      rows: [
        { label: 'Cut pauses & build pacing', status: 'Done' },
        { label: 'Custom motion & sound design', status: 'Done' },
        { label: 'YouTube + Reels + Thumbnails', status: 'Packaged' }
      ]
    },
    {
      step: '03',
      title: '3. Leave notes & post in 4K',
      description:
        'Click anywhere on the video timeline to request changes. Once it feels right, download your ready-to-post 4K files and publish.',
      stageLabel: 'Step 03 · Review',
      stageMeta: 'Unlimited tweaks',
      rows: [
        { label: 'Click video to leave notes', status: 'Frame.io' },
        { label: 'Revisions updated fast', status: 'Same day' },
        { label: 'Download clean 4K masters', status: 'Ready to post' }
      ]
    }
  ];

  const monthlyDeliverables = [
    {
      qty: '4x',
      unit: 'per month',
      title: 'Master YouTube Episodes',
      badge: null as string | null,
      summary:
        '10-20 min narrative cuts engineered to hold viewers past the critical 3-minute drop-off.',
      specs: ['Zero dead air', 'Curated B-roll', '4K Rec.709 + Audio Mix']
    },
    {
      qty: '12x',
      unit: 'per month',
      title: 'Vertical Short-Form Reels',
      badge: null as string | null,
      summary:
        'Extracted from your weekly recording into native 9:16 assets for Reels, TikTok, and Shorts.',
      specs: ['3x weekly output', 'Custom AE Motion', 'Layered SFX']
    },
    {
      qty: '4x',
      unit: 'per month',
      title: 'High-CTR Custom Thumbnails',
      badge: null as string | null,
      summary:
        'Mobile-tested packaging paired with pre-shoot hook feedback for click-to-watch continuity.',
      specs: ['2 concepts per episode', 'Mobile legibility check', 'A/B angle testing']
    }
  ];

  return (
    <div className="min-h-screen bg-[#f3f3f1] text-[#141414] relative">
      <ScrollProgressBar />

      {/* Skip to Content Link (WCAG 2.2 AA) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#141414] focus:text-white focus:rounded-full focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      {/* ========================================================================= */}
      {/* 1. FLOATING DARK CAPSULE NAVBAR                                           */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-40 w-full pt-3.5 sm:pt-4 px-4 pointer-events-none">
        <div className="pointer-events-auto max-w-[780px] mx-auto rounded-full bg-[#141414]/95 backdrop-blur-md text-white pl-3 pr-2 py-2 shadow-[var(--shadow-nav)] flex items-center justify-between gap-3 border border-white/10">
          <a href="#hero" className="flex items-center gap-2.5 group shrink-0">
            <img
              src="/thomas_portrait.jpg"
              alt="Thomas Nguyen"
              className="w-7 h-7 rounded-full object-cover grayscale contrast-110 ring-1 ring-white/20"
            />
            <span className="font-medium text-[13.5px] tracking-tight text-white whitespace-nowrap">
              Thomas Nguyen
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-5 text-[13px] font-medium text-white/70 whitespace-nowrap"
          >
            <a href="#work" className="hover:text-white transition-colors whitespace-nowrap">
              Work
            </a>
            <a href="#process" className="hover:text-white transition-colors whitespace-nowrap">
              Process
            </a>
            <a href="#pricing" className="hover:text-white transition-colors whitespace-nowrap">
              Deliverables
            </a>
            <a href="#results" className="hover:text-white transition-colors whitespace-nowrap">
              Reviews
            </a>
            <a href="#faq" className="hover:text-white transition-colors whitespace-nowrap">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href="/offer"
              onClick={handleOfferRedirect}
              className="hidden sm:inline-flex px-2.5 py-1.5 text-white/75 hover:text-white text-[12px] font-medium rounded-full transition-colors items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>Offer</span>
              <ArrowUpRight size={12} className="opacity-70" />
            </a>
            <button
              type="button"
              onClick={handleCalendlyRedirect}
              className="px-4 h-9 sm:h-auto sm:py-2 bg-white hover:bg-[#efefed] active:scale-[0.98] text-[#141414] text-xs font-medium rounded-full transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Book Call</span>
              <ArrowRight size={12} />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              {mobileMenuOpen ? <X size={15} /> : <Menu size={15} />}
            </button>
          </div>
        </div>

        {/* Mobile Floating Dark Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden pointer-events-auto mt-2 max-w-[780px] mx-auto rounded-[24px] bg-[#141414] text-white p-3 shadow-2xl border border-white/10 flex flex-col gap-1 text-sm font-medium"
            >
              <a
                href="#work"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3.5 rounded-[14px] hover:bg-white/10 transition-colors"
              >
                Work
              </a>
              <a
                href="#process"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3.5 rounded-[14px] hover:bg-white/10 transition-colors"
              >
                Process
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3.5 rounded-[14px] hover:bg-white/10 transition-colors"
              >
                Deliverables
              </a>
              <a
                href="#results"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3.5 rounded-[14px] hover:bg-white/10 transition-colors"
              >
                Reviews
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3.5 rounded-[14px] hover:bg-white/10 transition-colors"
              >
                FAQ
              </a>
              <a
                href="/offer"
                onClick={handleOfferRedirect}
                className="mt-1 py-2.5 px-3.5 rounded-[14px] bg-white/10 hover:bg-white/15 flex items-center justify-between transition-colors"
              >
                <span>30-Day Offer</span>
                <ArrowUpRight size={14} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="relative z-10">
        {/* ========================================================================= */}
        {/* BAND 1: FULL-BLEED KAWSAR-CLEAN HERO + BRAND STRIP                        */}
        {/* ========================================================================= */}
        <section id="hero" className="relative w-full">
          {/* Hero Core (Full-bleed on #f3f3f1): Avatar + Tilted Pill, 2-Line Headline, 2 Buttons */}
          <div className="w-full px-6 sm:px-10 pt-14 sm:pt-24 pb-16 sm:pb-24 text-center flex flex-col items-center">
            {/* Centered Circular Avatar + Tilted White Pill */}
            <Reveal immediate delay={20} y={8}>
              <div className="relative inline-flex items-center justify-center mb-7">
                <img
                  src="/thomas_portrait.jpg"
                  alt="Thomas Nguyen"
                  className="w-[72px] h-[72px] sm:w-[80px] sm:h-[80px] rounded-full object-cover grayscale contrast-115 ring-4 ring-white shadow-sm"
                />
                <div className="absolute -right-[78px] sm:-right-[92px] top-1 -rotate-6 bg-white rounded-full px-3 py-1.5 shadow-[var(--shadow-pill)] flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] animate-pulse shrink-0" />
                  <span className="text-[11px] font-medium text-[#141414]">Thomas · 2 spots</span>
                </div>
              </div>
            </Reveal>

            {/* Clean Single-Font 2-Line Headline (Short-form, YouTube & VSL) */}
            <h1 className="text-[28px] sm:text-[44px] lg:text-[52px] font-medium tracking-[-0.03em] leading-[1.12] max-w-4xl mx-auto">
              <span className="block sm:whitespace-nowrap hero-gradient-text">
                <RevealWords
                  text="Short-form, YouTube & VSL"
                  immediate
                  baseDelay={50}
                  stepDelay={24}
                />
              </span>
              <span className="block sm:whitespace-nowrap hero-gradient-text">
                <RevealWords
                  text="editing for founders in 48h."
                  immediate
                  baseDelay={150}
                  stepDelay={24}
                />
              </span>
            </h1>

            {/* 2 Clean Pill Buttons */}
            <Reveal immediate delay={280} y={10}>
              <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCalendlyRedirect}
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#141414] hover:bg-[#262626] active:scale-[0.99] text-white text-sm font-medium rounded-full shadow-[var(--shadow-cta)] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowRight size={14} />
                </button>

                <a
                  href="#work"
                  className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-[#efefed] text-sm font-medium text-[#141414] rounded-full shadow-[var(--shadow-pill)] transition-all cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <span>Watch Reels</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Full-Bleed White Client Logo Strip */}
          <div className="w-full bg-white border-y border-[#e6e5e2] py-7 sm:py-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_10%,black_90%,transparent_100%)]">
            <div className="animate-marquee-reverse flex items-center gap-12 sm:gap-16 md:gap-20 pr-12 sm:pr-16 md:pr-20 w-max">
              {brandLogosRow.map((b, i) => (
                <a
                  key={`brand-${i}`}
                  href={b.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center shrink-0 opacity-55 hover:opacity-100 hover:scale-105 transition-all duration-200"
                  title={b.name}
                >
                  <img
                    src={b.src}
                    alt={b.name}
                    className={`${b.hClass} w-auto max-w-[140px] sm:max-w-[165px] object-contain filter brightness-0`}
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 2: SELECTED WORKS (#work — SHORT FORM 9:16 FIRST)                    */}
        {/* ========================================================================= */}
        <section id="work" className="py-16 sm:py-22 scroll-mt-20">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6 space-y-9">
            <Reveal>
              <div className="text-center space-y-2.5 max-w-xl mx-auto">
                <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.1]">
                  Selected works.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#6b6b6b] leading-relaxed">
                  Short-form Reels first, followed by SaaS launches and YouTube VSLs.
                </p>
              </div>
            </Reveal>

            {/* Unified Controls Bar: Floating White Pill Tracks */}
            <Reveal delay={60}>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                {/* Format Filter Tabs (Short Form First) */}
                <div
                  role="tablist"
                  aria-label="Filter projects by category"
                  className="inline-flex flex-wrap items-center p-1.5 rounded-full bg-white shadow-[var(--shadow-pill)] self-start"
                >
                  {[
                    { id: 'all' as const, label: `All (${showcaseVideos.length})` },
                    { id: 'reels' as const, label: `Short Form 9:16 (${reelsCount})` },
                    { id: 'saas' as const, label: `SaaS (${saasCount})` },
                    { id: 'vsl' as const, label: `VSL & YouTube (${vslCount})` }
                  ].map((tab) => {
                    const isActive = formatFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setFormatFilter(tab.id);
                          setViewMode('grid');
                        }}
                        className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isActive ? 'text-white' : 'text-[#6b6b6b] hover:text-[#141414]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="work-format-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-[#141414] rounded-full"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* View Toggle */}
                <div
                  role="tablist"
                  aria-label="Portfolio layout view"
                  className="inline-flex items-center p-1.5 rounded-full bg-white shadow-[var(--shadow-pill)] self-start sm:self-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                      viewMode === 'grid'
                        ? 'bg-[#141414] text-white'
                        : 'text-[#6b6b6b] hover:text-[#141414]'
                    }`}
                  >
                    <LayoutGrid size={12} />
                    <span>Grid</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'carousel'}
                    onClick={() => setViewMode('carousel')}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      viewMode === 'carousel'
                        ? 'bg-[#141414] text-white'
                        : 'text-[#6b6b6b] hover:text-[#141414]'
                    }`}
                  >
                    Motion Stream
                  </button>
                </div>
              </div>
            </Reveal>

            <AnimatePresence mode="wait">
              {viewMode === 'carousel' ? (
                <motion.div
                  key="carousel-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="gx-marquee select-none"
                  aria-label="Selected works, auto-scrolling. Hover to pause."
                >
                  <div className="gx-rows">
                    {/* ROW 1 */}
                    <div className="gx-track-left" role="list">
                      {row1Videos.map((video, idx) => (
                        <button
                          key={`r1-${video.id}-${idx}`}
                          type="button"
                          role="listitem"
                          onClick={() => setLightboxVideo(video)}
                          aria-label={`Play ${video.title} fullscreen`}
                          className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[20px] bg-[#141414] transition-all duration-300 h-[185px] sm:h-[225px] md:h-[255px] ${
                            video.aspect === '16:9' ? 'aspect-[16/9]' : 'aspect-[9/16]'
                          }`}
                        >
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            loading="lazy"
                            className="w-full h-full object-cover brightness-[0.95] group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500"
                          />

                          <span
                            aria-hidden="true"
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/95 text-[#141414] shadow-md flex items-center justify-center opacity-95 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200"
                          >
                            <Play size={15} fill="currentColor" className="ml-0.5" />
                          </span>
                        </button>
                      ))}
                    </div>

                    {/* ROW 2 */}
                    <div className="gx-track-right" role="list">
                      {row2Videos.map((video, idx) => (
                        <button
                          key={`r2-${video.id}-${idx}`}
                          type="button"
                          role="listitem"
                          onClick={() => setLightboxVideo(video)}
                          aria-label={`Play ${video.title} fullscreen`}
                          className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[20px] bg-[#141414] transition-all duration-300 h-[185px] sm:h-[225px] md:h-[255px] ${
                            video.aspect === '16:9' ? 'aspect-[16/9]' : 'aspect-[9/16]'
                          }`}
                        >
                          <img
                            src={video.thumbnail}
                            alt={video.title}
                            loading="lazy"
                            className="w-full h-full object-cover brightness-[0.95] group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500"
                          />

                          <span
                            aria-hidden="true"
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/95 text-[#141414] shadow-md flex items-center justify-center opacity-95 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200"
                          >
                            <Play size={15} fill="currentColor" className="ml-0.5" />
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`grid-view-${formatFilter}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-10"
                >
                  {isDefaultAllGrid ? (
                    <>
                      {/* 1. Short Form 9:16 Vertical Reels Grid (Top Featured) */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-left px-1">
                          <span className="text-xs font-medium uppercase tracking-wider text-[#6b6b6b]">
                            Short Form 9:16
                          </span>
                          <span className="text-xs font-medium text-[#6b6b6b]">
                            {verticalVideos.length} edits
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
                          {displayedVerticalVideos.map((video) => (
                            <motion.div
                              key={video.id}
                              whileHover={{ y: -4 }}
                              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                              className="group text-left"
                            >
                              <button
                                type="button"
                                onClick={() => setLightboxVideo(video)}
                                aria-label={`Play ${video.title} fullscreen`}
                                className="relative w-full aspect-[9/16] rounded-[20px] overflow-hidden bg-[#141414] shadow-[var(--shadow-card)] cursor-pointer block"
                              >
                                <img
                                  src={video.thumbnail}
                                  alt={video.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover brightness-[0.96] group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500"
                                />
                                <span
                                  aria-hidden="true"
                                  className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium"
                                >
                                  9:16
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 text-[#141414] shadow-md flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                                >
                                  <Play size={16} fill="currentColor" className="ml-0.5" />
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 text-white"
                                >
                                  <span className="block text-[10px] text-white/75 truncate">{video.author}</span>
                                  <span className="block text-xs font-medium truncate">{video.title}</span>
                                </span>
                              </button>
                            </motion.div>
                          ))}
                        </div>

                        {verticalVideos.length > 4 && (
                          <div className="text-center pt-3">
                            <button
                              type="button"
                              onClick={() => setShowAllVideos(!showAllVideos)}
                              className="px-6 min-h-[42px] py-2.5 bg-white hover:bg-[#141414] hover:text-white text-[#141414] text-xs font-medium rounded-full shadow-[var(--shadow-pill)] inline-flex items-center gap-2 transition-colors cursor-pointer"
                            >
                              <span>
                                {showAllVideos
                                  ? 'Show fewer Reels'
                                  : `Show all ${verticalVideos.length} Vertical Reels`}
                              </span>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* 2. Long Form & SaaS 16:9 (4 featured by default, expandable) */}
                      {allLongFormVideos.length > 0 && (
                        <div className="space-y-4 pt-6 border-t border-[#e6e5e2]">
                          <div className="flex items-center justify-between text-left px-1">
                            <span className="text-xs font-medium uppercase tracking-wider text-[#6b6b6b]">
                              Long Form &amp; SaaS 16:9
                            </span>
                            <span className="text-xs font-medium text-[#6b6b6b]">
                              {allLongFormVideos.length} edits
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {displayedLongFormVideos.map((video) => (
                              <motion.div
                                key={video.id}
                                whileHover={{ y: -4 }}
                                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                className="group text-left"
                              >
                                <button
                                  type="button"
                                  onClick={() => setLightboxVideo(video)}
                                  aria-label={`Play ${video.title} fullscreen`}
                                  className="relative w-full aspect-[16/9] rounded-[20px] overflow-hidden bg-[#141414] shadow-[var(--shadow-card)] cursor-pointer block"
                                >
                                  <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover brightness-[0.96] group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500"
                                  />
                                  <span
                                    aria-hidden="true"
                                    className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium"
                                  >
                                    16:9
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 text-[#141414] shadow-md flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                                  >
                                    <Play size={17} fill="currentColor" className="ml-0.5" />
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 flex items-end justify-between text-white"
                                  >
                                    <span className="min-w-0 pr-3">
                                      <span className="block text-[11px] text-white/75 truncate">{video.author}</span>
                                      <span className="block text-sm font-medium truncate">{video.title}</span>
                                    </span>
                                    <span className="text-[11px] font-medium text-white/85 shrink-0">{video.metric}</span>
                                  </span>
                                </button>
                              </motion.div>
                            ))}
                          </div>

                          {allLongFormVideos.length > 4 && (
                            <div className="text-center pt-3">
                              <button
                                type="button"
                                onClick={() => setShowAllLongForm(!showAllLongForm)}
                                className="px-6 min-h-[42px] py-2.5 bg-white hover:bg-[#141414] hover:text-white text-[#141414] text-xs font-medium rounded-full shadow-[var(--shadow-pill)] inline-flex items-center gap-2 transition-colors cursor-pointer"
                              >
                                <span>
                                  {showAllLongForm
                                    ? 'Show fewer Long-Form edits'
                                    : `Show all ${allLongFormVideos.length} Long-Form & SaaS edits`}
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  ) : (
                    /* Filtered Grid (Short Form 9:16, SaaS, or VSL & YouTube) */
                    <div
                      className={`grid gap-4 sm:gap-5 items-start ${
                        formatFilter === 'saas' || formatFilter === 'vsl'
                          ? 'grid-cols-1 md:grid-cols-2'
                          : 'grid-cols-2 md:grid-cols-4'
                      }`}
                    >
                      {filteredVideos.map((video, idx) => (
                        <motion.div
                          key={video.id}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: Math.min(idx * 0.04, 0.2),
                            ease: [0.22, 1, 0.36, 1]
                          }}
                          whileHover={{ y: -4 }}
                          className={`group text-left ${
                            formatFilter === 'all' && video.aspect === '16:9' ? 'col-span-2' : ''
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setLightboxVideo(video)}
                            aria-label={`Play ${video.title} fullscreen`}
                            className={`relative w-full rounded-[20px] overflow-hidden bg-[#141414] shadow-[var(--shadow-card)] cursor-pointer block ${
                              video.aspect === '16:9' ? 'aspect-[16/9]' : 'aspect-[9/16]'
                            }`}
                          >
                            <img
                              src={video.thumbnail}
                              alt={video.title}
                              loading="lazy"
                              className="w-full h-full object-cover brightness-[0.96] group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500"
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-medium"
                            >
                              {video.aspect}
                            </span>
                            <span
                              aria-hidden="true"
                              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/95 text-[#141414] shadow-md flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                            >
                              <Play size={16} fill="currentColor" className="ml-0.5" />
                            </span>
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/80 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-250 text-white"
                            >
                              <span className="block text-[10px] text-white/75 truncate">{video.author}</span>
                              <span className="block text-xs sm:text-sm font-medium truncate">{video.title}</span>
                            </span>
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 3: CLEAN 3-LINE EDITORIAL STUDIO STATEMENT                           */}
        {/* ========================================================================= */}
        <section className="py-14 sm:py-20 px-4 sm:px-6" aria-label="Studio statement">
          <div className="max-w-[920px] mx-auto text-center">
            <Reveal delay={60}>
              <p className="text-[24px] sm:text-[34px] lg:text-[42px] font-medium leading-[1.6] sm:leading-[1.58] tracking-[-0.03em]">
                {/* Line 1 */}
                <span className="sm:block text-[#141414]">
                  We edit{' '}
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex relative align-middle mx-2.5 -mt-1 -rotate-2 bg-white rounded-[10px] p-1 shadow-[var(--shadow-sticker)] items-center"
                  >
                    <img
                      src="/thumbnails/vardum-teaser.jpg"
                      alt=""
                      className="w-[66px] h-[38px] object-cover rounded-[6px]"
                    />
                    <span className="absolute -bottom-2 -right-2 px-1.5 py-0.5 rounded-full bg-[#1591DC] text-white text-[9px] font-medium tracking-normal shadow-sm leading-none">
                      Thomas
                    </span>
                  </span>{' '}
                  short-form &amp; YouTube
                </span>{' '}
                {/* Line 2 */}
                <span className="sm:block">
                  <span className="text-[#141414]">videos</span>{' '}
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex relative align-middle mx-2.5 -mt-1 rotate-2 bg-white rounded-[10px] px-2.5 py-2 shadow-[var(--shadow-sticker)] flex-col gap-1 w-[76px]"
                  >
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F56]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFBD2E]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-[#27C93F]" />
                    </span>
                    <span className="block w-full h-1.5 rounded-full bg-[#efefed] overflow-hidden">
                      <span className="block w-2/3 h-full rounded-full bg-[#141414]" />
                    </span>
                    <span className="absolute -bottom-2 -left-2 px-1.5 py-0.5 rounded-full bg-[#7c3aed] text-white text-[9px] font-medium tracking-normal shadow-sm leading-none">
                      Frame.io
                    </span>
                  </span>{' '}
                  <span className="text-[#8a8a86]">built to hold attention</span>
                </span>{' '}
                {/* Line 3 */}
                <span className="sm:block text-[#8a8a86]">
                  and land{' '}
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex relative align-middle mx-2.5 -mt-1 -rotate-2 bg-white rounded-[10px] px-2.5 py-1.5 shadow-[var(--shadow-sticker)] items-end gap-[3px] h-[36px]"
                  >
                    <span className="w-[3.5px] h-2.5 rounded-full bg-[#d4d3cf]" />
                    <span className="w-[3.5px] h-4 rounded-full bg-[#141414]" />
                    <span className="w-[3.5px] h-5 rounded-full bg-[#141414]" />
                    <span className="w-[3.5px] h-3 rounded-full bg-[#d4d3cf]" />
                    <span className="w-[3.5px] h-4.5 rounded-full bg-[#141414]" />
                    <span className="w-[3.5px] h-5 rounded-full bg-[#fde68a]" />
                    <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-[#ec4899] text-white text-[9px] font-medium tracking-normal shadow-sm leading-none">
                      48h
                    </span>
                  </span>{' '}
                  better clients.
                </span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 4: STACKED 2-COLUMN SPLIT PROCESS CARDS (#process)                   */}
        {/* ========================================================================= */}
        <section id="process" className="py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="text-center space-y-2.5 max-w-xl mx-auto">
                <h2 className="text-[32px] sm:text-[44px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.08]">
                  How it works.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#6b6b6b]">
                  You film once a week. We handle every step from raw clip to ready-to-post video.
                </p>
              </div>
            </Reveal>

            <div className="space-y-6 pt-12">
              {/* STEP 1: CLIENT <-> THOMAS CHAT MOCKUP */}
              <Reveal delay={40}>
                <div className="bg-white rounded-[28px] p-5 sm:p-8 lg:p-10 shadow-[var(--shadow-card)] grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-10 items-center text-left">
                  <div className="space-y-4">
                    <div className="w-9 h-9 rounded-full bg-[#efefed] text-sm font-medium text-[#141414] flex items-center justify-center">
                      1
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.15]">
                      {howItWorksColumns[0].title.replace(/^1\.\s*/, '')}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#6b6b6b] leading-[1.6] max-w-sm">
                      {howItWorksColumns[0].description}
                    </p>
                  </div>

                  <div className="bg-[#efefed] rounded-[20px] p-5 sm:p-7 min-h-[250px] flex flex-col justify-center gap-3">
                    <div className="flex items-end gap-2.5 max-w-[90%]">
                      <img
                        src="/clients/yoni_smolyar.jpg"
                        alt="Client"
                        className="w-7 h-7 rounded-full object-cover shrink-0"
                      />
                      <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-xs sm:text-[13px] text-[#141414] shadow-xs leading-snug">
                        Just dropped this week&apos;s raw talking-head clips in Drive.
                      </div>
                    </div>

                    <div className="flex items-end gap-2.5 max-w-[88%]">
                      <img
                        src="/clients/yoni_smolyar.jpg"
                        alt="Client"
                        className="w-7 h-7 rounded-full object-cover shrink-0 opacity-0"
                        aria-hidden="true"
                      />
                      <div className="rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-xs sm:text-[13px] text-[#141414] shadow-xs leading-snug">
                        Can we sharpen the first 3 seconds so viewers don&apos;t bounce?
                      </div>
                    </div>

                    <div className="flex items-end justify-end gap-2.5 ml-auto max-w-[90%] pt-1">
                      <div className="rounded-2xl rounded-tr-sm bg-[#141414] text-white px-4 py-2.5 text-xs sm:text-[13px] leading-snug">
                        Got it. Rewriting the opening hook now, first cut lands in 48h.
                      </div>
                      <img
                        src="/thomas_portrait.jpg"
                        alt="Thomas Nguyen"
                        className="w-7 h-7 rounded-full object-cover grayscale shrink-0"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2.5 ml-auto">
                      <div className="rounded-full bg-white px-3 py-2 flex items-center gap-1 shadow-xs" aria-hidden="true">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#141414]/70" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#141414]/45" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#141414]/25" />
                      </div>
                      <img
                        src="/thomas_portrait.jpg"
                        alt="Thomas Nguyen"
                        className="w-7 h-7 rounded-full object-cover grayscale shrink-0"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* STEP 2: AFTER EFFECTS / TIMELINE LAYERS MOCKUP */}
              <Reveal delay={80}>
                <div className="bg-white rounded-[28px] p-5 sm:p-8 lg:p-10 shadow-[var(--shadow-card)] grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-10 items-center text-left">
                  <div className="space-y-4">
                    <div className="w-9 h-9 rounded-full bg-[#efefed] text-sm font-medium text-[#141414] flex items-center justify-center">
                      2
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.15]">
                      {howItWorksColumns[1].title.replace(/^2\.\s*/, '')}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#6b6b6b] leading-[1.6] max-w-sm">
                      {howItWorksColumns[1].description}
                    </p>
                  </div>

                  <div className="bg-[#efefed] rounded-[20px] p-5 sm:p-7 min-h-[250px] flex items-center justify-center">
                    <div className="w-full bg-white rounded-[16px] overflow-hidden shadow-xs grid grid-cols-[145px_1fr] sm:grid-cols-[185px_1fr]">
                      <div className="p-3.5 border-r border-[#efefed] space-y-2">
                        <div className="flex items-center gap-1.5 pb-1.5 border-b border-[#efefed]">
                          <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
                          <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
                          <span className="text-[11px] font-medium text-[#141414] ml-1 truncate">
                            After Effects
                          </span>
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-[#8a8a86] pt-1">
                          Layers
                        </div>
                        <div className="space-y-1">
                          <div className="bg-[#141414] text-white rounded-[8px] px-2.5 py-1.5 text-[11px] font-medium truncate">
                            # Hook_0-3s_AE
                          </div>
                          <div className="px-2.5 py-1.5 text-[11px] text-[#6b6b6b] truncate">
                            Kinetic_Type
                          </div>
                          <div className="px-2.5 py-1.5 text-[11px] text-[#6b6b6b] truncate">
                            SFX_Riser_Mix
                          </div>
                          <div className="px-2.5 py-1.5 text-[11px] text-[#6b6b6b] truncate">
                            Rec709_Grade
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 flex flex-col justify-between gap-3 bg-[#fafaf8]">
                        <div className="relative rounded-[10px] overflow-hidden aspect-[16/9] bg-[#141414]">
                          <img
                            src="/thumbnails/vardum-teaser.jpg"
                            alt="Vardum edit preview frame"
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-medium">
                            00:02:14
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[10px] font-medium text-[#6b6b6b]">
                            <span>TIMELINE</span>
                            <span>48H DRAFT</span>
                          </div>
                          <div className="relative h-2 rounded-full bg-[#efefed] overflow-hidden">
                            <div className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-[#141414]" />
                            <span className="absolute top-1/2 -translate-y-1/2 left-[62%] -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#1591DC] ring-2 ring-white" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* STEP 3: FRAME.IO REVIEW & 4K DELIVERY MOCKUP */}
              <Reveal delay={120}>
                <div className="bg-white rounded-[28px] p-5 sm:p-8 lg:p-10 shadow-[var(--shadow-card)] grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6 lg:gap-10 items-center text-left">
                  <div className="space-y-4">
                    <div className="w-9 h-9 rounded-full bg-[#efefed] text-sm font-medium text-[#141414] flex items-center justify-center">
                      3
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.15]">
                      {howItWorksColumns[2].title.replace(/^3\.\s*/, '')}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#6b6b6b] leading-[1.6] max-w-sm">
                      {howItWorksColumns[2].description}
                    </p>
                  </div>

                  <div className="bg-[#efefed] rounded-[20px] p-5 sm:p-7 min-h-[250px] flex flex-col justify-center">
                    <div className="bg-white rounded-[16px] p-4 sm:p-5 shadow-xs space-y-3.5">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#efefed]">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-2 h-2 rounded-full bg-[#22c55e] shrink-0" />
                          <span className="text-xs font-medium text-[#141414] truncate">
                            Frame.io · v2 Final Cut
                          </span>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#22c55e]/15 text-[#15803d] text-[10px] font-medium shrink-0">
                          Approved
                        </span>
                      </div>

                      <div className="bg-[#fafaf8] rounded-[12px] p-3.5 flex items-start gap-3">
                        <img
                          src="/clients/bryce_haddock.jpg"
                          alt="Bryce Haddock"
                          className="w-8 h-8 rounded-full object-cover shrink-0"
                        />
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-[#141414]">Bryce Haddock</span>
                            <span className="bg-[#141414] text-white font-medium text-[10px] px-1.5 py-0.5 rounded">
                              00:08
                            </span>
                          </div>
                          <p className="text-xs text-[#6b6b6b] leading-snug">
                            Pacing on the hook is dialed in. Ready to post!
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="text-[11px] text-[#6b6b6b]">
                          YouTube 4K + 3 Reels + Thumbnails
                        </span>
                        <span className="px-3.5 py-1.5 rounded-full bg-[#141414] text-white text-[11px] font-medium inline-flex items-center gap-1.5">
                          <Check size={11} />
                          <span>Download 4K</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 5: MONTHLY DELIVERABLES (#pricing)                                   */}
        {/* ========================================================================= */}
        <section id="pricing" className="py-16 sm:py-24 scroll-mt-20">
          <span id="services" className="sr-only">
            Deliverables &amp; Content Engine
          </span>

          <div className="max-w-[1040px] mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="space-y-1.5 text-left">
                <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.1]">
                  What you get every month.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#6b6b6b]">
                  Everything included in the 30-Day Content Engine retainer.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-[28px] bg-white shadow-[var(--shadow-card)] overflow-hidden text-left">
                <div className="divide-y divide-[#efefed]">
                  {monthlyDeliverables.map((item) => (
                    <div
                      key={item.title}
                      className="p-6 sm:p-8 hover:bg-[#fafaf8] transition-colors grid grid-cols-1 md:grid-cols-[120px_1fr_auto] items-start md:items-center gap-4 md:gap-6"
                    >
                      <div className="flex md:flex-col items-baseline md:items-start gap-2 md:gap-1">
                        <span className="text-2xl sm:text-[32px] font-semibold tracking-[-0.02em] text-[#141414] leading-none">
                          {item.qty}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#6b6b6b]">
                          {item.unit}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base sm:text-lg font-medium text-[#141414] tracking-tight">
                            {item.title}
                          </h3>
                          {item.badge && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#efefed] text-[#141414] text-[10px] font-medium uppercase tracking-wider">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-[#6b6b6b] leading-relaxed mt-1">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap md:justify-end gap-1.5 max-w-full md:max-w-[300px]">
                        {item.specs.map((spec) => (
                          <span
                            key={spec}
                            className="px-3 py-1 rounded-full bg-[#efefed] text-[11px] font-medium text-[#141414] whitespace-nowrap"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Operational Guarantee Strip */}
                <div className="bg-[#fafaf8] border-t border-[#efefed] px-6 sm:px-8 py-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-left">
                    <div className="flex items-start gap-2.5">
                      <Clock size={15} className="text-[#141414] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-[#141414]">
                          48-Hour First Draft
                        </div>
                        <div className="text-xs text-[#6b6b6b]">
                          Late first draft? That video is free
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-[#141414] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-[#141414]">
                          Pre-Shoot Hook Audit
                        </div>
                        <div className="text-xs text-[#6b6b6b]">
                          First 30s reviewed before filming
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <ShieldCheck size={15} className="text-[#141414] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-[#141414]">
                          Unlimited Revisions
                        </div>
                        <div className="text-xs text-[#6b6b6b]">
                          Frame-accurate Frame.io review
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Retainer Footer Action */}
                <div className="bg-white border-t border-[#efefed] px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left space-y-1">
                    <div className="flex flex-wrap items-baseline justify-center sm:justify-start gap-2.5">
                      <span className="text-2xl sm:text-3xl font-semibold text-[#141414] tracking-[-0.02em]">
                        $2,500
                        <span className="text-xs sm:text-sm font-normal text-[#6b6b6b] ml-0.5">/month</span>
                      </span>
                      <span className="text-xs sm:text-sm text-[#8a8a86] line-through">
                        $4,500/mo standalone
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#6b6b6b]">
                      The 30-Day Content Engine · $156 per finished video · Month-to-month, cancel anytime.
                    </p>
                  </div>
                  <a
                    href="/offer"
                    onClick={handleOfferRedirect}
                    className="w-full sm:w-auto shrink-0 px-6 py-3.5 rounded-full bg-[#141414] hover:bg-[#262626] active:scale-[0.99] text-white text-xs sm:text-sm font-medium shadow-[var(--shadow-cta)] transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap group"
                  >
                    <span>See Full Breakdown</span>
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 6: CLIENT REVIEWS (#results)                                         */}
        {/* ========================================================================= */}
        <section id="results" className="py-16 sm:py-24 scroll-mt-20 overflow-hidden">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.1] text-left">
                  Results from real founders.
                </h2>

                <div className="flex flex-col sm:flex-row sm:items-end md:items-center gap-5">
                  <p className="text-sm text-[#6b6b6b] max-w-sm font-normal leading-relaxed text-left">
                    What founders, coaches, and media teams say after handing off their editing.
                  </p>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => scrollCarousel('left')}
                      disabled={!canScrollLeft}
                      aria-label="Previous testimonial"
                      className="w-10 h-10 rounded-full bg-white hover:bg-[#141414] hover:text-white text-[#141414] shadow-[var(--shadow-pill)] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#141414] flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                    >
                      <ArrowLeft size={15} />
                    </button>

                    <span className="text-xs font-medium text-[#6b6b6b] px-1.5 select-none">
                      <span className="text-[#141414] font-semibold">
                        {String(activeSlideIndex + 1).padStart(2, '0')}
                      </span>{' '}
                      / {String(clientReviews.length).padStart(2, '0')}
                    </span>

                    <button
                      type="button"
                      onClick={() => scrollCarousel('right')}
                      disabled={!canScrollRight}
                      aria-label="Next testimonial"
                      className="w-10 h-10 rounded-full bg-white hover:bg-[#141414] hover:text-white text-[#141414] shadow-[var(--shadow-pill)] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white disabled:hover:text-[#141414] flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                    >
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div
                ref={carouselRef}
                className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
              >
                {clientReviews.map((rev, idx) => (
                  <div
                    key={idx}
                    data-review-card
                    className="w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] min-w-full sm:min-w-[calc((100%-24px)/2)] lg:min-w-[calc((100%-48px)/3)] shrink-0 snap-start rounded-[24px] bg-white shadow-[0_2px_12px_rgba(20,20,20,0.03)] p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 select-none text-left"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <span className="text-3xl font-medium text-[#141414] leading-none select-none block">
                          &ldquo;
                        </span>

                        <div className="flex flex-col items-end gap-1.5">
                          <div className="py-1 px-2.5 rounded-full bg-[#efefed] flex items-center gap-1.5">
                            <Zap size={10} className="text-[#141414] fill-[#141414]" />
                            <span className="text-[10px] font-medium tracking-tight text-[#141414] uppercase">
                              {rev.metric}
                            </span>
                          </div>

                          <div className="flex items-center gap-0.5 text-[#141414]">
                            {[1, 2, 3, 4, 5].map((s) => {
                              if (rev.stars >= s) {
                                return <Star key={s} size={10} fill="currentColor" />;
                              } else if (rev.stars >= s - 0.5) {
                                return <StarHalf key={s} size={10} fill="currentColor" />;
                              } else {
                                return <Star key={s} size={10} className="text-[#d4d3cf]" />;
                              }
                            })}
                            <span className="text-[10px] font-medium text-[#6b6b6b] ml-1">
                              {rev.stars.toFixed(1)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-[#141414] font-normal leading-relaxed">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    <div className="pt-5 mt-7 border-t border-[#efefed] flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={rev.avatar}
                          alt={rev.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-sm font-medium text-[#141414] tracking-tight leading-tight truncate">
                              {rev.name}
                            </h4>
                            <CheckCircle2 size={12} className="text-[#1591DC] shrink-0" />
                          </div>
                          <p className="text-xs text-[#6b6b6b] font-normal leading-tight mt-0.5 truncate">
                            {rev.role}
                          </p>
                        </div>
                      </div>

                      <span className="text-[11px] text-[#6b6b6b] font-medium flex items-center gap-1 shrink-0 ml-2">
                        <CheckCircle2 size={11} className="text-[#22c55e]" />
                        <span>Verified</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-5 flex items-center justify-center gap-0.5">
                {clientReviews.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setActiveSlideIndex(idx);
                      if (carouselRef.current) {
                        const card = carouselRef.current.querySelector('[data-review-card]') as HTMLElement;
                        const step = card ? card.offsetWidth + 24 : 380;
                        carouselRef.current.scrollTo({
                          left: idx * step,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    aria-label={`Go to review ${idx + 1}`}
                    aria-current={idx === activeSlideIndex ? 'true' : undefined}
                    className="h-9 min-w-[24px] px-1.5 flex items-center justify-center cursor-pointer group"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all block ${
                        idx === activeSlideIndex
                          ? 'w-6 bg-[#141414]'
                          : 'w-1.5 bg-[#d4d3cf] group-hover:bg-[#8a8a86]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="pt-8 relative w-screen left-1/2 -translate-x-1/2 overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_10%,black_90%,transparent_100%)]">
                <div className="animate-marquee flex items-center gap-3 pr-3 w-max">
                  {creatorPillsRow.map((creator, idx) => (
                    <div
                      key={`pill-${creator.name}-${idx}`}
                      className="bg-white rounded-full px-3.5 py-2 shadow-[var(--shadow-pill)] flex items-center gap-3 shrink-0"
                    >
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                      />
                      <div className="text-left leading-tight pr-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-medium text-[#141414] whitespace-nowrap">
                            {creator.name}
                          </span>
                          <CheckCircle2 size={11} className="text-[#1591DC] shrink-0" />
                        </div>
                        <div className="text-[11px] text-[#6b6b6b] whitespace-nowrap mt-0.5">
                          {creator.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 7: BEHIND THE CRAFT (#about)                                         */}
        {/* ========================================================================= */}
        <section id="about" className="py-12 sm:py-20 scroll-mt-20">
          <div className="max-w-[960px] mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="bg-white rounded-[28px] p-6 sm:p-10 shadow-[var(--shadow-card)] flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className="shrink-0 w-full md:w-[270px] flex justify-center">
                  <div className="relative w-full max-w-[270px] aspect-[3/4] rounded-[20px] overflow-hidden bg-[#efefed]">
                    <img
                      src="/thomas_portrait.jpg"
                      alt="Thomas Nguyen"
                      className="w-full h-full object-cover grayscale contrast-115"
                    />
                  </div>
                </div>

                <div className="space-y-4 text-left flex-1">
                  <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.14]">
                    I&apos;ve edited 800+ videos for founders over the past 3 years.
                  </h2>

                  <p className="text-sm sm:text-[15px] text-[#6b6b6b] leading-[1.6]">
                    I&apos;m Thomas. I edit short-form Reels, YouTube episodes, and VSLs for founders and coaches who film their own footage.
                  </p>

                  <p className="text-sm sm:text-[15px] text-[#6b6b6b] leading-[1.6]">
                    After 800+ cuts, the same problem shows up on most raw clips. Good ideas lose viewers in the first 3 seconds when long pauses, slow intros, and busy templates sit in the way.
                  </p>

                  <p className="text-sm sm:text-[15px] text-[#6b6b6b] leading-[1.6]">
                    I never pass your clips to a junior editor. I check your hook before you film, cut the timeline myself, and review every file before uploading it to Frame.io.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#141414] font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#1591DC] shrink-0" />
                      <span>48-hour first draft (late draft is free)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#1591DC] shrink-0" />
                      <span>Unlimited Frame.io revisions</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#1591DC] shrink-0" />
                      <span>Rec.709 color and mixed audio</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#1591DC] shrink-0" />
                      <span>Custom After Effects motion</span>
                    </div>
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={handleCalendlyRedirect}
                      className="px-7 py-3.5 bg-[#141414] hover:bg-[#262626] active:scale-[0.99] text-white text-xs sm:text-sm font-medium rounded-full shadow-[var(--shadow-cta)] inline-flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <span>Book a 30-Min Strategy Call</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 8: DIRECT BOOKING SECTION (#booking)                                 */}
        {/* ========================================================================= */}
        <section id="booking" className="py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <Reveal>
              <div className="text-center space-y-2.5">
                <h2 className="text-[30px] sm:text-[40px] font-medium tracking-[-0.03em] text-[#141414] leading-[1.1]">
                  Schedule your 30-minute call.
                </h2>
                <p className="text-sm text-[#6b6b6b]">
                  Lock in your onboarding slot and review your channel retention plan directly with Thomas.
                </p>

                <div className="pt-3 flex items-center justify-center">
                  <div
                    role="tablist"
                    aria-label="Booking method"
                    className="inline-flex items-center p-1.5 rounded-full bg-white shadow-[var(--shadow-pill)]"
                  >
                    {[
                      { id: 'calendly' as const, label: 'Book Call on Calendar' },
                      { id: 'form' as const, label: 'Send Direct Inquiry' }
                    ].map((tab) => {
                      const isActive = bookingTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setBookingTab(tab.id)}
                          className={`relative px-4 sm:px-5 min-h-[40px] sm:min-h-0 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                            isActive ? 'text-white' : 'text-[#6b6b6b] hover:text-[#141414]'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="booking-tab-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 bg-[#141414] rounded-full"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <AnimatePresence mode="wait">
                {bookingTab === 'calendly' ? (
                  <motion.div
                    key="booking-calendly"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <BookingCalendar />
                  </motion.div>
                ) : (
                  <motion.div
                    key="booking-form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="bg-white rounded-[28px] p-6 sm:p-9 shadow-[var(--shadow-card)] space-y-4 max-w-xl mx-auto text-left"
                  >
                    <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                    {formError && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 p-3 rounded-[14px] bg-[#fef2f2] border border-[#fecaca] text-xs font-medium text-[#991b1b]"
                      >
                        <AlertCircle size={14} className="shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <label htmlFor="inquiry-name" className="text-xs font-medium text-[#141414] block">
                        Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (formError) setFormError(null);
                        }}
                        className="w-full bg-[#fafaf8] border border-[#e6e5e2] rounded-[12px] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#8a8a86] focus:border-[#141414] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="inquiry-email" className="text-xs font-medium text-[#141414] block">
                        Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (formError) setFormError(null);
                        }}
                        className="w-full bg-[#fafaf8] border border-[#e6e5e2] rounded-[12px] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#8a8a86] focus:border-[#141414] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-medium text-[#141414] block">Video Format</span>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'The 30-Day Content Engine',
                          'Long Form YouTube',
                          'Short Form Reels',
                          'Thumbnail & Hook Package'
                        ].map((type) => (
                          <button
                            type="button"
                            key={type}
                            aria-pressed={videoType === type}
                            onClick={() => setVideoType(type)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              videoType === type
                                ? 'bg-[#141414] text-white'
                                : 'bg-[#efefed] text-[#6b6b6b] hover:text-[#141414]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-medium text-[#141414] block">Monthly Budget</span>
                      <div className="flex flex-wrap gap-2">
                        {['$1,500 - $2,500', '$2,500/mo (Full Retainer)', '$5,000+'].map((b) => (
                          <button
                            type="button"
                            key={b}
                            aria-pressed={budgetRange === b}
                            onClick={() => setBudgetRange(b)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                              budgetRange === b
                                ? 'bg-[#141414] text-white'
                                : 'bg-[#efefed] text-[#6b6b6b] hover:text-[#141414]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="inquiry-notes" className="text-xs font-medium text-[#141414] block">
                        Notes
                      </label>
                      <textarea
                        id="inquiry-notes"
                        rows={3}
                        placeholder="Tell us about your channels, goals, or reference links..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#fafaf8] border border-[#e6e5e2] rounded-[12px] px-3.5 py-2.5 text-sm text-[#141414] placeholder:text-[#8a8a86] focus:border-[#141414] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-[#141414] hover:bg-[#262626] active:scale-[0.99] text-white text-xs font-medium rounded-full shadow-[var(--shadow-cta)] tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-all"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : formSubmitted ? (
                        <>
                          <Check size={14} />
                          <span>Inquiry Sent! We will reply within 24 hours</span>
                        </>
                      ) : (
                        <>
                          <Send size={13} />
                          <span>Submit Project Brief</span>
                        </>
                      )}
                    </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 9: FAQ (#faq)                                                        */}
        {/* ========================================================================= */}
        <section id="faq" className="py-14 sm:py-20 scroll-mt-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="text-center space-y-1.5">
                <h2 className="text-[30px] sm:text-[38px] font-medium tracking-[-0.03em] text-[#141414]">
                  Frequently asked questions.
                </h2>
                <p className="text-sm text-[#6b6b6b]">
                  Everything you need to know before getting started.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="bg-white rounded-[28px] px-6 sm:px-9 py-2 shadow-[var(--shadow-card)] divide-y divide-[#efefed]">
                {faqs.map((item, i) => (
                  <div key={i}>
                    <button
                      type="button"
                      aria-expanded={activeFaq === i}
                      onClick={() => toggleFaq(i)}
                      className="w-full flex justify-between items-center py-5 text-left text-[15px] sm:text-base font-medium text-[#141414] hover:opacity-75 transition-opacity cursor-pointer gap-4"
                    >
                      <span>{item.q}</span>
                      <span
                        className="w-8 h-8 rounded-full bg-[#f3f3f1] text-[#141414] flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {activeFaq === i ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {activeFaq === i && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 pr-10 text-sm text-[#6b6b6b] leading-relaxed">
                            {item.a}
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
        {/* BAND 10: SIGNATURE DARK CHARCOAL CTA BANNER                               */}
        {/* ========================================================================= */}
        <section className="pt-4 pb-16">
          <div className="max-w-[1040px] mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="relative rounded-[32px] bg-[#141414] text-white p-8 sm:p-14 overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-[var(--shadow-nav)]">
                <div
                  className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/[0.06] blur-3xl"
                  aria-hidden="true"
                />
                <div className="trakyo-bars-dark absolute inset-0 pointer-events-none opacity-60" aria-hidden="true" />

                <div className="relative z-10 space-y-2.5 max-w-lg text-left">
                  <h2 className="text-[28px] sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.1] text-white">
                    Turn your raw footage into paying clients.
                  </h2>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Story-first pacing, custom After Effects motion, and guaranteed 48-hour delivery.
                  </p>
                </div>

                <div className="relative z-10 shrink-0 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={handleCalendlyRedirect}
                    className="w-full md:w-auto px-7 py-3.5 bg-white hover:bg-[#efefed] active:scale-[0.99] text-[#141414] text-sm font-medium rounded-full inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Book a 30-Min Strategy Call</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-[#e6e5e2] bg-[#f3f3f1] py-8 px-6 md:px-12 relative z-20">
        <div className="max-w-[1040px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/thomas_portrait.jpg"
              alt="Thomas Nguyen"
              className="w-6 h-6 rounded-full object-cover grayscale"
            />
            <p className="text-xs text-[#6b6b6b] text-center sm:text-left">
              &copy; 2026 Thomas Nguyen Studio. All rights reserved. ·{' '}
              <a
                href="/offer"
                onClick={handleOfferRedirect}
                className="hover:underline text-[#141414] font-medium transition-colors whitespace-nowrap"
              >
                30-Day Offer
              </a>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://x.com/thomasnguyenMOV"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white text-[#6b6b6b] hover:text-white hover:bg-[#141414] shadow-[var(--shadow-pill)] transition-colors flex items-center justify-center"
              title="X"
              aria-label="X profile"
            >
              <XLogo size={13} />
            </a>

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
              href="https://www.facebook.com/profile.php?id=100063990921099"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white text-[#6b6b6b] hover:text-white hover:bg-[#141414] shadow-[var(--shadow-pill)] transition-colors flex items-center justify-center"
              title="Facebook"
              aria-label="Facebook profile"
            >
              <Facebook size={15} className="sm:w-[14px] sm:h-[14px]" />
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

      {/* FULLSCREEN CINEMA LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxVideo && (
          <motion.div
            id="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxVideo.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxVideo(null);
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/92 backdrop-blur-sm p-3 sm:p-6 gap-3"
          >
            {/* Top Bar: Counter + Format Pill + Book Call CTA + Close */}
            <div className="w-full max-w-5xl flex items-center justify-between gap-3 text-white pt-1">
              <div className="flex items-center gap-2.5 min-w-0 text-left">
                <span className="px-2 py-0.5 rounded-full bg-white/15 font-medium text-[11px] shrink-0">
                  {String((lightboxIndex >= 0 ? lightboxIndex : 0) + 1).padStart(2, '0')} /{' '}
                  {String(lightboxPool.length).padStart(2, '0')}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/10 font-medium text-[11px] text-neutral-300 shrink-0">
                  {lightboxVideo.aspect}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCalendlyRedirect}
                  className="hidden sm:inline-flex px-3.5 py-2 rounded-[8px] bg-white hover:bg-[#f4f3f2] text-[#1c1917] text-xs font-medium items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxVideo(null)}
                  aria-label="Close video lightbox"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-[8px] bg-white hover:bg-[#f4f3f2] text-[#1c1917] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Center Player Stage + Desktop Prev/Next */}
            <div className="relative flex-1 w-full flex items-center justify-center min-h-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const cur = lightboxIndex >= 0 ? lightboxIndex : 0;
                  const prevIdx = (cur - 1 + lightboxPool.length) % lightboxPool.length;
                  setLightboxVideo(lightboxPool[prevIdx]);
                }}
                aria-label="Previous piece"
                className="hidden sm:flex absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-[8px] bg-white hover:bg-[#f4f3f2] text-[#1c1917] items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft size={17} />
              </button>

              <motion.div
                key={lightboxVideo.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={`relative bg-black rounded-[14px] overflow-hidden border border-white/20 shadow-2xl ${
                  lightboxVideo.aspect === '16:9'
                    ? 'w-[min(92vw,880px)] aspect-[16/9] max-h-[68vh]'
                    : 'h-[min(64vh,580px)] aspect-[9/16]'
                }`}
              >
                {lightboxVideo.videoSrc ? (
                  <video
                    key={lightboxVideo.videoSrc}
                    src={lightboxVideo.videoSrc}
                    poster={lightboxVideo.thumbnail}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <iframe
                    key={lightboxVideo.vimeoId}
                    src={`https://player.vimeo.com/video/${lightboxVideo.vimeoId}?autoplay=1&badge=0&autopause=0&player_id=0&app_id=58479`}
                    className="w-full h-full object-cover"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title={lightboxVideo.title}
                  />
                )}
              </motion.div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const cur = lightboxIndex >= 0 ? lightboxIndex : 0;
                  const nextIdx = (cur + 1) % lightboxPool.length;
                  setLightboxVideo(lightboxPool[nextIdx]);
                }}
                aria-label="Next piece"
                className="hidden sm:flex absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-[8px] bg-white hover:bg-[#f4f3f2] text-[#1c1917] items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight size={17} />
              </button>
            </div>

            {/* Bottom Mobile Controls + Quick Playlist Switcher Strip */}
            <div className="w-full max-w-4xl space-y-2.5">
              <div className="flex sm:hidden items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const cur = lightboxIndex >= 0 ? lightboxIndex : 0;
                    const prevIdx = (cur - 1 + lightboxPool.length) % lightboxPool.length;
                    setLightboxVideo(lightboxPool[prevIdx]);
                  }}
                  className="px-4 min-h-[40px] py-2.5 rounded-[8px] bg-white/15 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleCalendlyRedirect}
                  className="px-4 min-h-[40px] py-2.5 rounded-[8px] bg-white text-[#1c1917] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const cur = lightboxIndex >= 0 ? lightboxIndex : 0;
                    const nextIdx = (cur + 1) % lightboxPool.length;
                    setLightboxVideo(lightboxPool[nextIdx]);
                  }}
                  className="px-4 min-h-[40px] py-2.5 rounded-[8px] bg-white/15 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-1">
                {lightboxPool.map((item) => {
                  const isCurrent = item.id === lightboxVideo.id;
                  return (
                    <button
                      key={`thumb-${item.id}`}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxVideo(item);
                      }}
                      aria-label={`Switch to ${item.title}`}
                      className={`relative shrink-0 rounded-[6px] overflow-hidden cursor-pointer transition-all ${
                        item.aspect === '16:9' ? 'w-16 h-10' : 'w-9 h-12'
                      } ${
                        isCurrent
                          ? 'ring-2 ring-white opacity-100 scale-105'
                          : 'opacity-45 hover:opacity-85'
                      }`}
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
