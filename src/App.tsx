import BookingCalendar from './BookingCalendar';
import { Reveal, RevealWords, ScrollProgressBar } from './Reveal';
import { motion, AnimatePresence } from 'motion/react';
import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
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
  vimeoId: string;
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
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [bookingTab, setBookingTab] = useState<'calendly' | 'form'>('calendly');
  const [showAllVideos, setShowAllVideos] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid');
  const [formatFilter, setFormatFilter] = useState<'all' | '9:16' | '16:9'>('all');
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
    {
      id: 'reel-01',
      vimeoId: '1229475646',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '01 · Conversion',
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
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '02 · Hook Engine',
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
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '03 · Kinetic Pacing',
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
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '04 · Pacing',
      title: 'Motion Pacing & Dynamic Cuts',
      author: 'Vlady',
      authorRole: 'Digital Course Creator & Brand',
      company: 'VLADY OFFICIAL',
      metric: '3.2x Product Sales',
      thumbnail: '/thumbnails/1212585180.jpg',
      avatar: '/clients/vlady.jpg'
    },
    {
      id: 'wide-03',
      vimeoId: '1252321656',
      aspect: '16:9',
      formatLabel: 'Brand Motion 16:9',
      tag: '05 · Brand Motion 16:9',
      title: 'Brand Motion & Visual Hook',
      author: 'Checkmate',
      authorRole: 'Consumer Brand',
      company: 'CHECKMATE',
      metric: '16:9 Motion Edit',
      thumbnail: '/thumbnails/1252321656.jpg',
      avatar: '/thomas_portrait.jpg'
    },
    {
      id: 'wide-04',
      vimeoId: '1252321419',
      aspect: '16:9',
      formatLabel: 'YouTube Long-Form 16:9',
      tag: '06 · YouTube Intro 16:9',
      title: 'YouTube Long-Form Intro & Retention Hook',
      author: 'Long-Form Showcase',
      authorRole: 'YouTube Retention Edit',
      company: 'THOMAS NGUYEN STUDIO',
      metric: '16:9 Narrative Intro',
      thumbnail: '/thumbnails/1252321419.jpg',
      avatar: '/thomas_portrait.jpg'
    },
    {
      id: 'wide-05',
      vimeoId: '1252321395',
      aspect: '16:9',
      formatLabel: 'Commercial Motion 16:9',
      tag: '07 · Commercial 16:9',
      title: 'Commercial Motion Sequence',
      author: 'Checkmate',
      authorRole: 'Consumer Brand',
      company: 'CHECKMATE',
      metric: '16:9 Commercial Cut',
      thumbnail: '/thumbnails/1252321395.jpg',
      avatar: '/thomas_portrait.jpg'
    },
    {
      id: 'wide-06',
      vimeoId: '1252322083',
      aspect: '16:9',
      formatLabel: 'Product Launch 16:9',
      tag: '08 · Product Motion 16:9',
      title: 'Product Launch & Motion Edit',
      author: 'Revvy',
      authorRole: 'Product Brand',
      company: 'REVVY',
      metric: '16:9 Product Showcase',
      thumbnail: '/thumbnails/1252322083.jpg',
      avatar: '/thomas_portrait.jpg'
    },
    {
      id: 'wide-01',
      vimeoId: '1234323889',
      aspect: '16:9',
      formatLabel: 'Commercial Narrative 16:9',
      tag: '05 · Commercial 16:9',
      title: 'Commercial Brand Narrative & Motion Systems',
      author: 'Northbound Media',
      authorRole: 'Growth Marketing Agency',
      company: 'NORTHBOUND MEDIA',
      metric: '+340% Pipeline Calls',
      thumbnail: '/thumbnails/1234323889.jpg',
      avatar: '/clients/bryce_haddock.jpg'
    },
    {
      id: 'reel-05',
      vimeoId: '1212585217',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '06 · Branding',
      title: 'Brand Identity & Aesthetics',
      author: 'CreateMore',
      authorRole: 'Creative Agency & Studio',
      company: 'CREATEMORE',
      metric: '84% 5S Retention',
      thumbnail: '/thumbnails/1212585217.jpg',
      avatar: '/clients/bryce_haddock.jpg'
    },
    {
      id: 'wide-02',
      vimeoId: '1234323845',
      aspect: '16:9',
      formatLabel: 'VSL Direct Response 16:9',
      tag: '07 · High Ticket VSL',
      title: 'High Ticket VSL Architecture & Editorial',
      author: 'Eugene Fomin',
      authorRole: 'Founder, Booster.LLC',
      company: 'BOOSTER.LLC',
      metric: '4.5x Organic Views',
      thumbnail: '/thumbnails/1234323845.jpg',
      avatar: '/clients/eugene_fomin.jpg'
    },
    {
      id: 'reel-06',
      vimeoId: '1212585328',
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
    {
      id: 'reel-09',
      vimeoId: '1234323872',
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '11 · App Retention',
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
      aspect: '9:16',
      formatLabel: 'Short Form 9:16',
      tag: '12 · Direct Response',
      title: 'High Energy Direct Response Cut',
      author: 'Fitness Hibrido',
      authorRole: 'Fitness Brand & Coaching',
      company: 'FITNESS HIBRIDO',
      metric: '1.4M Organic Reach',
      thumbnail: '/thumbnails/1234323843.jpg',
      avatar: '/clients/raul_ocana.jpg'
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
    allVertical[8]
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
      name: 'Bryce Haddock',
      handle: '@northboundmedia',
      role: 'Founder, Northbound Media',
      avatar: '/clients/bryce_haddock.jpg',
      metric: '+340% Pipeline Calls',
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
      metric: '+210% Inbound Inbox',
      comment:
        'Honestly one of the few editors who understands story flow instead of just spamming flashy zooms. Sent him a batch of raw talking head clips and every single hook felt intentional. Saved our team dozens of hours.',
      stars: 5,
      location: 'United States'
    },
    {
      name: 'Kaleem Iqbal Hashmi',
      handle: '@kaleemix',
      role: 'Founder, Kaleemix Media',
      avatar: '/clients/kaleemix.jpg',
      metric: '1.8M Monthly Views',
      comment:
        'Thomas has great creative instincts. He knows when to let a moment breathe and when to speed up the cut. Our clients constantly ask who edits our social clips. Super communicative on Slack too.',
      stars: 5,
      location: 'United Kingdom'
    },
    {
      name: 'Yoni Smolyar',
      handle: '@yoniman.mp4',
      role: 'Founder, The Brainrot App',
      avatar: '/clients/yoni_smolyar.jpg',
      metric: '+1.2M Organic App Views',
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
      metric: '1.4M Organic Reach',
      comment:
        'My retention graph on Instagram Reels completely changed after Thomas took over the editing. He finds the right b-roll without me having to script every second. 48 hour delivery is real.',
      stars: 4.5,
      location: 'Spain'
    },
    {
      name: 'Chali Weerakkody',
      handle: '@editozclub',
      role: 'Founder, Editoz Club',
      avatar: '/clients/chali_weerakkody.jpg',
      metric: '3.8x Engagement Lift',
      comment:
        'No template slop or recycled presets. Custom motion elements and clean sound effects that match the brand identity. Engagement and comments doubled on our recent series.',
      stars: 4.5,
      location: 'United Kingdom'
    },
    {
      name: 'Eugene Fomin',
      handle: '@fomineugeneofficial',
      role: 'Founder, Booster.LLC',
      avatar: '/clients/eugene_fomin.jpg',
      metric: '4.5x Organic Views',
      comment:
        "Solid sound design and rhythm. What impressed me most was how quickly he understood our audience tone. Didn't have to explain basic concepts twice. Easily our best freelance hire this year.",
      stars: 5,
      location: 'Global'
    },
    {
      name: 'Vlady',
      handle: '@vladyography',
      role: 'Filmmaker & Content Creator',
      avatar: '/clients/vlady.jpg',
      metric: '3.2x Product Sales',
      comment:
        "As a creator myself I'm very picky with audio leveling and color grade. Thomas surprised me with the first draft quality. Helped us sell out our digital cohort without running paid ads.",
      stars: 4.5,
      location: 'Global'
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
      name: 'Kaleemix Media',
      src: '/brands/kaleemix_white.png',
      href: 'https://kaleemix.com/',
      hClass: 'h-4 sm:h-5'
    },
    {
      name: 'Northbound Media',
      src: '/brands/northbound_media_white.png',
      href: 'https://goingnorthbound.com/',
      hClass: 'h-4.5 sm:h-5.5'
    },
    {
      name: 'Wizlo',
      src: '/brands/wizlo_white.svg',
      href: 'https://www.wizlo.com/',
      hClass: 'h-5 sm:h-6'
    },
    {
      name: 'Editoz Club',
      src: '/brands/editoz_club_white.png',
      href: 'https://editozclub.com/',
      hClass: 'h-4 sm:h-5'
    },
    {
      name: 'Via Masi',
      src: '/brands/viamasi_white.svg',
      href: 'https://www.viamasi.com/',
      hClass: 'h-3.5 sm:h-4.5'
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
      name: 'CreateMore',
      src: '/brands/createmore_white.png',
      href: 'https://www.createmore.us/',
      hClass: 'h-5 sm:h-6'
    },
    {
      name: 'Checkmate',
      src: '/brands/checkmate_white.svg',
      href: 'https://www.itsacheckmate.com/',
      hClass: 'h-5 sm:h-6'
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

  const filteredVideos = showcaseVideos.filter((v) => {
    const matchesFormat = formatFilter === 'all' || v.aspect === formatFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      v.title.toLowerCase().includes(q) ||
      v.tag.toLowerCase().includes(q) ||
      v.formatLabel.toLowerCase().includes(q) ||
      v.author.toLowerCase().includes(q) ||
      v.metric.toLowerCase().includes(q);
    return matchesFormat && matchesQuery;
  });

  const reelsCount = showcaseVideos.filter((v) => v.aspect === '9:16').length;
  const wideCount = showcaseVideos.filter((v) => v.aspect === '16:9').length;
  const isDefaultAllGrid = formatFilter === 'all' && searchQuery.trim() === '';
  const verticalVideos = filteredVideos.filter((v) => v.aspect === '9:16');
  const horizontalVideos = filteredVideos.filter((v) => v.aspect === '16:9');
  const displayedVerticalVideos = showAllVideos ? verticalVideos : verticalVideos.slice(0, 8);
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
      a: 'Most freelance editors simply trim clips and add template presets. We operate as direct response conversion partners, engineering hook retention in the first 3 seconds, custom keyframing After Effects graphics, and pacing that guides the viewer directly toward your offer.'
    },
    {
      q: 'How does your 100% money back guarantee work?',
      a: 'It is an ironclad commitment. We set explicit view and retention targets prior to kickoff. If we do not hit those benchmarks within the 90 day window, you receive a full refund with zero friction and no awkward questions asked.'
    },
    {
      q: 'How fast is the delivery turnaround?',
      a: 'Our standard turnaround time is 48 hours per video. For high volume partners or urgent campaign deadlines, we also offer 24 hour expedited delivery.'
    },
    {
      q: 'How do we collaborate and send footage?',
      a: 'We set up a dedicated Frame.io project workspace and shared Google Drive or Dropbox for you. You drop in your raw files, and you can leave frame accurate timestamp feedback directly on the video.'
    },
    {
      q: 'What if I need changes on the video?',
      a: 'We offer unlimited revisions until you are completely satisfied with the pacing, retention score, and visual quality of the final master.'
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
      badge: '85%+ 5S Retention',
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
    <div className="min-h-screen bg-white text-[#1c1917] relative">
      <ScrollProgressBar />

      {/* Skip to Content Link (WCAG 2.2 AA) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-black focus:text-white focus:rounded-[4px] focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      {/* ========================================================================= */}
      {/* 1. TRAKYO-CLEAN STICKY HEADER                                             */}
      {/* ========================================================================= */}
      <header className="sticky top-0 z-40 w-full bg-white/92 backdrop-blur-md border-b border-[#e7e5e4]">
        <div className="max-w-[1200px] mx-auto h-[68px] px-4 sm:px-6 lg:px-10 flex justify-between items-center gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <a href="#hero" className="flex items-center gap-2.5 group shrink-0">
              <img
                src="/thomas_portrait.jpg"
                alt="Thomas Nguyen"
                className="w-7 h-7 rounded-full object-cover grayscale contrast-110"
              />
              <span className="font-medium text-sm tracking-tight text-[#1c1917] whitespace-nowrap">
                Thomas Nguyen
              </span>
            </a>

            <div className="hidden lg:block w-px h-6 bg-[#e7e5e4] shrink-0" aria-hidden="true" />

            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-[#57534e] whitespace-nowrap"
            >
              <a href="#work" className="hover:text-[#1c1917] transition-colors whitespace-nowrap">
                Work
              </a>
              <a href="#process" className="hover:text-[#1c1917] transition-colors whitespace-nowrap">
                How it works
              </a>
              <a href="#pricing" className="hover:text-[#1c1917] transition-colors whitespace-nowrap">
                Deliverables
              </a>
              <a href="#results" className="hover:text-[#1c1917] transition-colors whitespace-nowrap">
                Reviews
              </a>
              <a
                href="/offer"
                onClick={handleOfferRedirect}
                className="text-[#1c1917] hover:opacity-70 transition-opacity inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>30-Day Offer</span>
                <ArrowUpRight size={12} />
              </a>
              <a href="#faq" className="hover:text-[#1c1917] transition-colors whitespace-nowrap">
                FAQ
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/offer"
              onClick={handleOfferRedirect}
              className="hidden sm:inline-flex px-3.5 py-2 bg-[#f4f3f2] hover:bg-[#e7e5e4] text-[#1c1917] text-xs font-medium rounded-[4px] transition-colors items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>30-Day Offer</span>
              <ArrowUpRight size={12} className="text-[#57534e]" />
            </a>
            <button
              type="button"
              onClick={handleCalendlyRedirect}
              className="px-4 py-2 bg-[#1591DC] hover:bg-[#0f7bbd] active:scale-[0.98] text-white text-xs font-medium rounded-[4px] transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Book Call</span>
              <ArrowRight size={13} />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden w-9 h-9 rounded-[4px] bg-[#f4f3f2] hover:bg-[#e7e5e4] text-[#1c1917] flex items-center justify-center cursor-pointer"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden border-t border-[#e7e5e4] bg-white px-4 flex flex-col gap-1.5 text-sm font-medium text-[#1c1917]"
            >
              <div className="py-4 flex flex-col gap-1.5">
                <a
                  href="#work"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-[4px] hover:bg-[#f4f3f2]"
                >
                  Work
                </a>
                <a
                  href="#process"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-[4px] hover:bg-[#f4f3f2]"
                >
                  How it works
                </a>
                <a
                  href="#pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-[4px] hover:bg-[#f4f3f2]"
                >
                  Deliverables
                </a>
                <a
                  href="#results"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-[4px] hover:bg-[#f4f3f2]"
                >
                  Reviews
                </a>
                <a
                  href="/offer"
                  onClick={handleOfferRedirect}
                  className="py-2.5 px-3 rounded-[4px] bg-[#f4f3f2] flex items-center justify-between"
                >
                  <span>30-Day Offer</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-[4px] hover:bg-[#f4f3f2]"
                >
                  FAQ
                </a>
                <a
                  href="#booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-3 rounded-[4px] hover:bg-[#f4f3f2]"
                >
                  Book Call
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="relative z-10">
        {/* ========================================================================= */}
        {/* BAND 1: AIRY TRAKYO HERO                                                */}
        {/* ========================================================================= */}
        <section id="hero" className="relative bg-white overflow-hidden pt-16 sm:pt-24 pb-16 sm:pb-24">
          <div className="trakyo-bars-light absolute inset-x-0 top-0 h-[260px] pointer-events-none" aria-hidden="true" />

          <div className="relative max-w-[1160px] mx-auto px-4 sm:px-6 text-center space-y-6">
            <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-semibold tracking-[-0.03em] text-[#1c1917] leading-[1.08] max-w-3xl mx-auto [text-wrap:balance]">
              <RevealWords
                text="Film 45 minutes a week. We turn it into clients."
                immediate
                baseDelay={60}
                stepDelay={30}
              />
            </h1>

            <Reveal immediate delay={220} y={10}>
              <p className="text-[16px] sm:text-[18px] text-[#78716c] leading-[1.55] max-w-2xl mx-auto font-normal [text-wrap:balance]">
                Done-for-you YouTube and short-form video editing for founders and coaches. 4 episodes, 12 Reels, and 4 thumbnails every month, delivered in 48 hours.
              </p>
            </Reveal>

            <Reveal immediate delay={320} y={10}>
              <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleCalendlyRedirect}
                  className="w-full sm:w-auto px-6 py-3 bg-[#1591DC] hover:bg-[#0f7bbd] active:scale-[0.99] text-white text-sm font-medium rounded-[4px] inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Book a 15 Min Strategy Call</span>
                  <ArrowRight size={14} />
                </button>

                <a
                  href="#work"
                  className="w-full sm:w-auto px-5 py-3 bg-[#f4f3f2] hover:bg-[#e7e5e4] text-sm font-medium text-[#1c1917] rounded-[4px] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <span>Watch Client Results</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-2.5">
                <div className="flex items-center -space-x-2">
                  <img
                    src="/clients/via_masi.jpg"
                    alt="Via Masi"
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
                  <img
                    src="/clients/raul_ocana.jpg"
                    alt="Raul Ocana"
                    className="w-7 h-7 rounded-full object-cover border-2 border-white"
                  />
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#57534e]">
                  <div className="flex items-center gap-0.5 text-[#1c1917]" aria-label="Rated 4.9 out of 5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={11} fill="currentColor" />
                    ))}
                  </div>
                  <span>
                    <strong className="text-[#1c1917] font-medium">4.9 out of 5.0</strong> from 20+ Founders
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 2: TRAKYO SOCIAL PROOF BAND (#f4f3f2 FULL-BLEED)                     */}
        {/* ========================================================================= */}
        <section className="bg-[#f4f3f2] py-16 sm:py-20 overflow-hidden" aria-label="Creator proof and metrics">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <h2 className="text-[18px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#1c1917] leading-[1.4] text-left">
                Trusted by high-growth{' '}
                <span className="text-[#1591DC]">founders worldwide.</span>
              </h2>
            </Reveal>

            {/* Creator Pills Marquee (Left Scroll) */}
            <Reveal delay={80}>
              <div className="relative w-screen left-1/2 -translate-x-1/2 overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent_0%,black_10%,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_10%,black_90%,transparent_100%)]">
                <div className="animate-marquee flex items-center gap-3 pr-3 w-max">
                  {creatorPillsRow.map((creator, idx) => (
                    <div
                      key={`pill-${creator.name}-${idx}`}
                      className="bg-white rounded-[14px] px-3.5 py-2.5 flex items-center gap-3 shrink-0 hover:-translate-y-0.5 transition-transform duration-200"
                    >
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        className="w-9 h-9 rounded-full object-cover shrink-0"
                      />
                      <div className="text-left leading-tight">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-medium text-[#1c1917] whitespace-nowrap">
                            {creator.name}
                          </span>
                          <CheckCircle2 size={11} className="text-[#1591DC] shrink-0" />
                        </div>
                        <div className="text-[11px] text-[#57534e] whitespace-nowrap mt-0.5">
                          {creator.role}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Clean Monochrome Brand Logo Slider (Opposite Right Scroll) */}
            <Reveal delay={140}>
              <div className="pt-2 relative w-screen left-1/2 -translate-x-1/2 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent_0%,black_15%,black_85%,transparent_100%)] [-webkit-mask-image:linear-gradient(90deg,transparent_0%,black_15%,black_85%,transparent_100%)]">
                <div className="animate-marquee-reverse flex items-center gap-14 sm:gap-20 md:gap-24 pr-14 sm:pr-20 md:pr-24 w-max">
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
                        className={`${b.hClass} w-auto max-w-[150px] sm:max-w-[180px] object-contain filter brightness-0`}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 3: VIDEO SHOWCASE (#work)                                            */}
        {/* ========================================================================= */}
        <section id="work" className="bg-white py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-10">
            <Reveal>
              <div className="text-center space-y-3 max-w-xl mx-auto">
                <h2 className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.12]">
                  Selected works.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#57534e] leading-relaxed">
                  Tap any piece to watch in full screen with sound, or filter by vertical Reels and widescreen edits.
                </p>
              </div>
            </Reveal>

            {/* Unified Controls Bar: Format Filter Tabs + Search + View Switcher */}
            <Reveal delay={80}>
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
                {/* Format Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter projects by format"
                  className="inline-flex flex-wrap items-center p-1 rounded-[6px] bg-[#f4f3f2] self-start"
                >
                  {[
                    { id: 'all' as const, label: `All (${showcaseVideos.length})` },
                    { id: '9:16' as const, label: `Short Form 9:16 (${reelsCount})` },
                    { id: '16:9' as const, label: `YouTube & VSL 16:9 (${wideCount})` }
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
                        className={`relative px-3.5 py-1.5 rounded-[4px] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isActive ? 'text-[#1c1917]' : 'text-[#57534e] hover:text-[#1c1917]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="work-format-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-white rounded-[4px]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Search + View Toggle */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  {viewMode === 'grid' && (
                    <div className="bg-[#f4f3f2] border border-transparent rounded-[4px] px-3.5 py-2 flex items-center gap-2 w-full sm:w-64 focus-within:bg-white focus-within:border-[#1c1917] transition-colors">
                      <Search size={14} className="text-[#57534e] shrink-0" />
                      <label htmlFor="project-search" className="sr-only">
                        Filter by client, format, or result
                      </label>
                      <input
                        id="project-search"
                        type="text"
                        placeholder="Filter by client or style..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent border-none outline-none focus-visible:outline-none text-xs text-[#1c1917] placeholder:text-[#78716c] w-full"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => setSearchQuery('')}
                          aria-label="Clear filter"
                          className="text-[#57534e] hover:text-[#1c1917] cursor-pointer"
                        >
                          <X size={13} />
                        </button>
                      )}
                    </div>
                  )}

                  <div
                    role="tablist"
                    aria-label="Portfolio layout view"
                    className="inline-flex items-center p-1 rounded-[6px] bg-[#f4f3f2] self-start sm:self-auto"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === 'grid'}
                      onClick={() => setViewMode('grid')}
                      className={`px-3 py-1.5 rounded-[4px] text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                        viewMode === 'grid'
                          ? 'bg-white text-[#1c1917]'
                          : 'text-[#57534e] hover:text-[#1c1917]'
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
                      className={`px-3 py-1.5 rounded-[4px] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        viewMode === 'carousel'
                          ? 'bg-white text-[#1c1917]'
                          : 'text-[#57534e] hover:text-[#1c1917]'
                      }`}
                    >
                      Motion Stream
                    </button>
                  </div>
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
                          className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[14px] bg-[#1c1917] transition-all duration-300 h-[185px] sm:h-[225px] md:h-[255px] ${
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
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/92 text-[#1c1917] flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200"
                          >
                            <Play size={15} fill="currentColor" className="ml-0.5" />
                          </span>

                          <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 text-left bg-gradient-to-t from-black/90 via-black/55 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200 pointer-events-none">
                            <div className="text-white font-medium text-xs sm:text-sm leading-snug truncate">
                              {video.title}
                            </div>
                            <div className="flex items-center gap-1.5 mt-1 text-[10px] uppercase tracking-[0.12em] text-neutral-300 font-medium truncate">
                              <span>{video.author}</span>
                              <span className="text-white/40">/</span>
                              <span className="text-white">{video.metric}</span>
                            </div>
                          </div>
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
                          className={`group relative shrink-0 cursor-pointer overflow-hidden rounded-[14px] bg-[#1c1917] transition-all duration-300 h-[185px] sm:h-[225px] md:h-[255px] ${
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
                            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/92 text-[#1c1917] flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200"
                          >
                            <Play size={15} fill="currentColor" className="ml-0.5" />
                          </span>

                          <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 text-left bg-gradient-to-t from-black/90 via-black/55 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200 pointer-events-none">
                            <div className="text-white font-medium text-xs sm:text-sm leading-snug truncate">
                              {video.title}
                            </div>
                            <div className="flex items-center gap-1.5 mt-1 text-[10px] uppercase tracking-[0.12em] text-neutral-300 font-medium truncate">
                              <span>{video.author}</span>
                              <span className="text-white/40">/</span>
                              <span className="text-white">{video.metric}</span>
                            </div>
                          </div>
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
                  {filteredVideos.length === 0 ? (
                    <div className="rounded-[16px] bg-[#f4f3f2] p-10 text-center space-y-3">
                      <p className="text-sm font-medium text-[#1c1917]">
                        No projects matched &ldquo;{searchQuery}&rdquo;.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setFormatFilter('all');
                        }}
                        className="px-4 py-2 rounded-[4px] bg-white hover:bg-[#fafaf9] text-xs font-medium text-[#1c1917] cursor-pointer"
                      >
                        Reset filter
                      </button>
                    </div>
                  ) : isDefaultAllGrid ? (
                    <>
                      {/* 9:16 Vertical Reels Grid */}
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
                          {displayedVerticalVideos.map((video, idx) => (
                            <motion.div
                              key={video.id}
                              initial={{ opacity: 0, y: 18 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, amount: 0.1 }}
                              transition={{
                                duration: 0.5,
                                delay: Math.min(idx * 0.05, 0.25),
                                ease: [0.22, 1, 0.36, 1]
                              }}
                              whileHover={{ y: -4 }}
                              className="group text-left"
                            >
                              <button
                                type="button"
                                onClick={() => setLightboxVideo(video)}
                                aria-label={`Play ${video.title} fullscreen`}
                                className="relative w-full aspect-[9/16] rounded-[14px] overflow-hidden bg-[#1c1917] cursor-pointer block"
                              >
                                <img
                                  src={video.thumbnail}
                                  alt={video.title}
                                  loading="lazy"
                                  className="w-full h-full object-cover brightness-[0.96] group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500"
                                />
                                <span
                                  aria-hidden="true"
                                  className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono"
                                >
                                  9:16
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/92 text-[#1c1917] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                                >
                                  <Play size={16} fill="currentColor" className="ml-0.5" />
                                </span>
                              </button>
                              <div className="pt-2.5 space-y-0.5">
                                <div className="text-[13.5px] sm:text-sm font-medium text-[#1c1917] leading-snug truncate">
                                  {video.title}
                                </div>
                                <div className="text-xs text-[#57534e] truncate">
                                  {video.author} · {video.metric}
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>

                        {verticalVideos.length > 8 && (
                          <div className="text-center pt-2">
                            <button
                              type="button"
                              onClick={() => setShowAllVideos(!showAllVideos)}
                              className="px-5 py-2.5 bg-[#f4f3f2] hover:bg-[#e7e5e4] text-[#1c1917] text-xs font-medium rounded-[4px] inline-flex items-center gap-2 transition-colors cursor-pointer"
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

                      {/* 16:9 Widescreen YouTube & VSL Showcase Row */}
                      {horizontalVideos.length > 0 && (
                        <div className="space-y-4 pt-4 border-t border-[#e7e5e4]">
                          <div className="flex items-center justify-between text-left">
                            <span className="text-xs font-medium uppercase tracking-wider text-[#57534e]">
                              YouTube &amp; Widescreen 16:9
                            </span>
                            <span className="text-xs font-mono text-[#57534e]">
                              {horizontalVideos.length} edits
                            </span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {horizontalVideos.map((video, idx) => (
                              <motion.div
                                key={video.id}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.12 }}
                                transition={{
                                  duration: 0.5,
                                  delay: idx * 0.08,
                                  ease: [0.22, 1, 0.36, 1]
                                }}
                                whileHover={{ y: -4 }}
                                className="group text-left"
                              >
                                <button
                                  type="button"
                                  onClick={() => setLightboxVideo(video)}
                                  aria-label={`Play ${video.title} fullscreen`}
                                  className="relative w-full aspect-[16/9] rounded-[14px] overflow-hidden bg-[#1c1917] cursor-pointer block"
                                >
                                  <img
                                    src={video.thumbnail}
                                    alt={video.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover brightness-[0.96] group-hover:brightness-100 group-hover:scale-[1.03] transition-all duration-500"
                                  />
                                  <span
                                    aria-hidden="true"
                                    className="absolute top-3 left-3 px-2 py-0.5 rounded-[4px] bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono"
                                  >
                                    16:9
                                  </span>
                                  <span
                                    aria-hidden="true"
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/92 text-[#1c1917] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                                  >
                                    <Play size={17} fill="currentColor" className="ml-0.5" />
                                  </span>
                                </button>
                                <div className="pt-2.5 space-y-0.5">
                                  <div className="text-sm font-medium text-[#1c1917] leading-snug truncate">
                                    {video.title}
                                  </div>
                                  <div className="text-xs text-[#57534e] truncate">
                                    {video.author} · {video.metric}
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    /* Filtered Grid (9:16 only, 16:9 only, or search results) */
                    <div
                      className={`grid gap-4 sm:gap-5 items-start ${
                        formatFilter === '16:9'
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
                            className={`relative w-full rounded-[14px] overflow-hidden bg-[#1c1917] cursor-pointer block ${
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
                              className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-[4px] bg-black/60 backdrop-blur-xs text-white text-[10px] font-mono"
                            >
                              {video.aspect}
                            </span>
                            <span
                              aria-hidden="true"
                              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/92 text-[#1c1917] flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
                            >
                              <Play size={16} fill="currentColor" className="ml-0.5" />
                            </span>
                          </button>
                          <div className="pt-2.5 space-y-0.5">
                            <div className="text-[13.5px] sm:text-sm font-medium text-[#1c1917] leading-snug truncate">
                              {video.title}
                            </div>
                            <div className="text-xs text-[#57534e] truncate">
                              {video.author} · {video.metric}
                            </div>
                          </div>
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
        {/* BAND 4: TRAKYO "HOW IT WORKS." 3-COLUMN VISUAL WORKFLOW (#process)        */}
        {/* ========================================================================= */}
        <section id="process" className="bg-white py-16 sm:py-24 border-t border-[#e7e5e4] scroll-mt-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="text-center space-y-2.5 max-w-xl mx-auto">
                <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.1]">
                  How it works.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#57534e]">
                  You film once a week. We handle every step from raw clip to ready-to-post video.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 pt-12 text-left">
              {howItWorksColumns.map((col, idx) => (
                <div key={col.step}>
                  <Reveal delay={idx * 100}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col"
                    >
                      {/* Flat Tonal Stage with Soft Bottom Fade */}
                      <div className="h-[236px] rounded-[16px] bg-[#f4f3f2] px-5 pt-6 overflow-hidden relative flex items-end justify-center">
                        <div className="w-full rounded-t-[12px] bg-white border border-[#e7e5e4] border-b-0 p-4 space-y-2.5">
                          <div className="flex items-center justify-between border-b border-[#e7e5e4] pb-2.5">
                            <span className="text-xs font-medium text-[#1c1917]">
                              {col.stageLabel}
                            </span>
                            <span className="px-2 py-0.5 rounded-[4px] bg-[#f4f3f2] text-[11px] font-medium text-[#1c1917]">
                              {col.stageMeta}
                            </span>
                          </div>
                          <div className="space-y-2">
                            {col.rows.map((row) => (
                              <div
                                key={row.label}
                                className="flex items-center justify-between px-2.5 py-2 rounded-[6px] bg-[#fafaf9] text-xs"
                              >
                                <span className="font-medium text-[#1c1917] truncate">
                                  {row.label}
                                </span>
                                <span className="text-[11px] text-[#57534e] shrink-0 ml-2">
                                  {row.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#f4f3f2] to-transparent pointer-events-none"
                          aria-hidden="true"
                        />
                      </div>

                      {/* Clean Plain-English Copy Underneath */}
                      <div className="pt-5 space-y-1.5">
                        <h3 className="text-[18px] font-medium text-[#1c1917] tracking-[-0.02em]">
                          {col.title}
                        </h3>
                        <p className="text-sm text-[#57534e] leading-[1.55]">
                          {col.description}
                        </p>
                      </div>
                    </motion.div>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 5: MONTHLY DELIVERABLES (#pricing ON #f4f3f2 BAND)                   */}
        {/* ========================================================================= */}
        <section id="pricing" className="bg-[#f4f3f2] py-16 sm:py-24 scroll-mt-20">
          <span id="services" className="sr-only">
            Deliverables &amp; Content Engine
          </span>

          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="space-y-1.5 text-left">
                <h2 className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.12]">
                  What you get every month.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#57534e]">
                  Everything included in the 30-Day Content Engine retainer.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="rounded-[16px] bg-white overflow-hidden text-left">
                <div className="divide-y divide-[#e7e5e4]">
                  {monthlyDeliverables.map((item) => (
                    <div
                      key={item.title}
                      className="p-6 sm:p-7 hover:bg-[#fafaf9] transition-colors grid grid-cols-1 md:grid-cols-[120px_1fr_auto] items-start md:items-center gap-4 md:gap-6"
                    >
                      <div className="flex md:flex-col items-baseline md:items-start gap-2 md:gap-1">
                        <span className="text-2xl sm:text-[32px] font-medium tracking-[-0.03em] text-[#1c1917] leading-none">
                          {item.qty}
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#57534e]">
                          {item.unit}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base sm:text-lg font-medium text-[#1c1917] tracking-tight">
                            {item.title}
                          </h3>
                          {item.badge && (
                            <span className="px-2 py-0.5 rounded-[4px] bg-[#1591DC]/12 text-[#0f7bbd] text-[10px] font-medium uppercase tracking-wider">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-[#57534e] leading-relaxed mt-1">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap md:justify-end gap-1.5 max-w-full md:max-w-[290px]">
                        {item.specs.map((spec) => (
                          <span
                            key={spec}
                            className="px-2.5 py-1 rounded-[4px] bg-[#f4f3f2] text-[11px] font-medium text-[#1c1917] whitespace-nowrap"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Operational Guarantee Strip */}
                <div className="bg-[#fafaf9] border-t border-[#e7e5e4] px-6 sm:px-7 py-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 text-left">
                    <div className="flex items-start gap-2.5">
                      <Clock size={15} className="text-[#1c1917] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-[#1c1917]">
                          48-Hour First Draft
                        </div>
                        <div className="text-xs text-[#57534e]">
                          On-time or next edit free
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 size={15} className="text-[#1c1917] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-[#1c1917]">
                          Pre-Shoot Hook Audit
                        </div>
                        <div className="text-xs text-[#57534e]">
                          First 30s reviewed before filming
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <ShieldCheck size={15} className="text-[#1c1917] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-medium text-[#1c1917]">
                          Unlimited Revisions
                        </div>
                        <div className="text-xs text-[#57534e]">
                          Frame-accurate Frame.io review
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Retainer Footer Action */}
                <div className="bg-white border-t border-[#e7e5e4] px-6 sm:px-7 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left space-y-0.5">
                    <div className="text-sm sm:text-base font-medium text-[#1c1917] tracking-tight">
                      The 30-Day Content Engine
                    </div>
                    <p className="text-xs sm:text-sm text-[#57534e]">
                      Standalone market value $4,500/mo bundled into one turnkey partnership.
                    </p>
                  </div>
                  <a
                    href="/offer"
                    onClick={handleOfferRedirect}
                    className="w-full sm:w-auto shrink-0 px-5 py-3 rounded-[4px] bg-[#1591DC] hover:bg-[#0f7bbd] active:scale-[0.99] text-white text-xs sm:text-sm font-medium transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap group"
                  >
                    <span>View Full 30-Day Offer</span>
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 6: CLIENT REVIEWS (#results ON WHITE CANVAS)                         */}
        {/* ========================================================================= */}
        <section id="results" className="bg-white py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <h2 className="text-[32px] sm:text-[40px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.12] text-left">
                  Results from real founders.
                </h2>

                <div className="flex flex-col sm:flex-row sm:items-end md:items-center gap-5">
                  <p className="text-sm text-[#57534e] max-w-sm font-normal leading-relaxed text-left">
                    Real revenue, inbound pipeline growth, and retention results from founders worldwide.
                  </p>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => scrollCarousel('left')}
                      disabled={!canScrollLeft}
                      aria-label="Previous testimonial"
                      className="w-10 h-10 rounded-[4px] bg-[#f4f3f2] hover:bg-[#e7e5e4] text-[#1c1917] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                    >
                      <ArrowLeft size={15} />
                    </button>

                    <span className="text-xs font-mono font-medium text-[#57534e] px-1.5 select-none">
                      <span className="text-[#1c1917] font-semibold">
                        {String(activeSlideIndex + 1).padStart(2, '0')}
                      </span>{' '}
                      / {String(clientReviews.length).padStart(2, '0')}
                    </span>

                    <button
                      type="button"
                      onClick={() => scrollCarousel('right')}
                      disabled={!canScrollRight}
                      aria-label="Next testimonial"
                      className="w-10 h-10 rounded-[4px] bg-[#f4f3f2] hover:bg-[#e7e5e4] text-[#1c1917] disabled:opacity-35 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer active:scale-95"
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
                className="flex gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory py-1 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
              >
                {clientReviews.map((rev, idx) => (
                  <div
                    key={idx}
                    data-review-card
                    className="w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] min-w-full sm:min-w-[calc((100%-24px)/2)] lg:min-w-[calc((100%-48px)/3)] shrink-0 snap-start rounded-[16px] bg-[#f4f3f2] hover:bg-[#edeceb] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 select-none text-left"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <span className="text-3xl font-medium text-[#1c1917] leading-none select-none block">
                          &ldquo;
                        </span>

                        <div className="flex flex-col items-end gap-1.5">
                          <div className="py-1 px-2.5 rounded-[4px] bg-white flex items-center gap-1.5">
                            <Zap size={10} className="text-[#1c1917] fill-[#1c1917]" />
                            <span className="text-[10px] font-mono font-medium tracking-tight text-[#1c1917] uppercase">
                              {rev.metric}
                            </span>
                          </div>

                          <div className="flex items-center gap-0.5 text-[#1c1917]">
                            {[1, 2, 3, 4, 5].map((s) => {
                              if (rev.stars >= s) {
                                return <Star key={s} size={10} fill="currentColor" />;
                              } else if (rev.stars >= s - 0.5) {
                                return <StarHalf key={s} size={10} fill="currentColor" />;
                              } else {
                                return <Star key={s} size={10} className="text-[#d6d3d1]" />;
                              }
                            })}
                            <span className="text-[10px] font-mono font-medium text-[#57534e] ml-1">
                              {rev.stars.toFixed(1)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-[#1c1917] font-normal leading-relaxed">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>

                    <div className="pt-5 mt-7 border-t border-[#e7e5e4] flex items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={rev.avatar}
                          alt={rev.name}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-sm font-medium text-[#1c1917] tracking-tight leading-tight truncate">
                              {rev.name}
                            </h4>
                            <CheckCircle2 size={12} className="text-[#1591DC] shrink-0" />
                          </div>
                          <p className="text-xs text-[#57534e] font-normal leading-tight mt-0.5 truncate">
                            {rev.role}
                          </p>
                        </div>
                      </div>

                      <span className="text-[11px] font-mono text-[#57534e] font-medium flex items-center gap-1 shrink-0 ml-2">
                        <CheckCircle2 size={11} className="text-emerald-600" />
                        <span>Verified</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-6 flex items-center justify-center gap-2">
                {clientReviews.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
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
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeSlideIndex ? 'w-6 bg-[#1591DC]' : 'w-1.5 bg-[#d6d3d1] hover:bg-[#78716c]'
                    }`}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 7: BEHIND THE CRAFT (#about ON #f4f3f2 BAND)                         */}
        {/* ========================================================================= */}
        <section id="about" className="bg-[#f4f3f2] py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-[920px] mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className="shrink-0 w-full md:w-[280px] flex justify-center">
                  <div className="relative w-full max-w-[280px] aspect-[3/4] rounded-[16px] overflow-hidden bg-white">
                    <img
                      src="/thomas_portrait.jpg"
                      alt="Thomas Nguyen"
                      className="w-full h-full object-cover grayscale contrast-115"
                    />
                  </div>
                </div>

                <div className="space-y-4 text-left flex-1">
                  <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.14]">
                    3 years in the trenches. 800+ reels crafted frame by frame.
                  </h2>

                  <p className="text-sm sm:text-[15px] text-[#57534e] leading-[1.6]">
                    Hi, I&apos;m Thomas. I am a visual retention strategist and direct response video editor partnering with founders, executive coaches, and creators worldwide.
                  </p>

                  <p className="text-sm sm:text-[15px] text-[#57534e] leading-[1.6]">
                    I spent 3 years analyzing viewer drop off curves at 2 a.m. and testing hundreds of hook variations. Most creators lose 60% of their audience in the first 3 seconds not because their message is weak, but because generic editing kills momentum.
                  </p>

                  <p className="text-sm sm:text-[15px] text-[#57534e] leading-[1.6]">
                    I don&apos;t use generic CapCut presets or flashy filler. Every cut, sound effect, and motion graphic is built to turn passive scrollers into paying clients.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#1c1917] font-medium">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#1591DC] shrink-0" />
                      <span>800+ Reels crafted frame by frame</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#1591DC] shrink-0" />
                      <span>48H Turnaround guarantee</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#1591DC] shrink-0" />
                      <span>Rec.709 Studio color calibration</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-[#1591DC] shrink-0" />
                      <span>Frame.io collaborative review</span>
                    </div>
                  </div>

                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={handleCalendlyRedirect}
                      className="px-6 py-3 bg-[#1591DC] hover:bg-[#0f7bbd] active:scale-[0.99] text-white text-xs sm:text-sm font-medium rounded-[4px] inline-flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <span>Book a 15 Min Strategy Call</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* BAND 8: DIRECT BOOKING SECTION (#booking ON WHITE CANVAS)                 */}
        {/* ========================================================================= */}
        <section id="booking" className="bg-white py-16 sm:py-24 scroll-mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
            <Reveal>
              <div className="text-center space-y-2.5">
                <h2 className="text-[30px] sm:text-[38px] font-medium tracking-[-0.03em] text-[#1c1917] leading-[1.12]">
                  Schedule your 15 minute strategy call.
                </h2>
                <p className="text-sm text-[#57534e]">
                  Lock in your onboarding slot and review your channel retention plan directly with Thomas.
                </p>

                <div className="pt-3 flex items-center justify-center">
                  <div
                    role="tablist"
                    aria-label="Booking method"
                    className="inline-flex items-center p-1 rounded-[6px] bg-[#f4f3f2]"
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
                          className={`relative px-5 py-2 rounded-[4px] text-xs font-medium transition-colors cursor-pointer ${
                            isActive ? 'text-[#1c1917]' : 'text-[#57534e] hover:text-[#1c1917]'
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="booking-tab-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 bg-white rounded-[4px]"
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
                    className="bg-[#f4f3f2] rounded-[16px] p-6 sm:p-8 space-y-4 max-w-xl mx-auto text-left"
                  >
                    <form onSubmit={handleFormSubmit} className="space-y-4" noValidate>
                    {formError && (
                      <div
                        role="alert"
                        className="flex items-center gap-2 p-3 rounded-[6px] bg-[#fef2f2] border border-[#fecaca] text-xs font-medium text-[#991b1b]"
                      >
                        <AlertCircle size={14} className="shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <label htmlFor="inquiry-name" className="text-xs font-medium text-[#1c1917] block">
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
                        className="w-full bg-white border border-[#e7e5e4] rounded-[6px] px-3.5 py-2.5 text-sm text-[#1c1917] placeholder:text-[#78716c] focus:border-[#1c1917] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="inquiry-email" className="text-xs font-medium text-[#1c1917] block">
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
                        className="w-full bg-white border border-[#e7e5e4] rounded-[6px] px-3.5 py-2.5 text-sm text-[#1c1917] placeholder:text-[#78716c] focus:border-[#1c1917] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-medium text-[#1c1917] block">Video Format</span>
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
                            className={`px-3 py-1.5 rounded-[4px] text-xs font-medium transition-colors cursor-pointer ${
                              videoType === type
                                ? 'bg-[#1591DC] text-white'
                                : 'bg-white text-[#57534e] hover:text-[#1c1917]'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-xs font-medium text-[#1c1917] block">Monthly Budget</span>
                      <div className="flex flex-wrap gap-2">
                        {['$1,500 - $2,500', '$2,500/mo (Full Retainer)', '$5,000+'].map((b) => (
                          <button
                            type="button"
                            key={b}
                            aria-pressed={budgetRange === b}
                            onClick={() => setBudgetRange(b)}
                            className={`px-3 py-1.5 rounded-[4px] text-xs font-medium transition-colors cursor-pointer ${
                              budgetRange === b
                                ? 'bg-[#1591DC] text-white'
                                : 'bg-white text-[#57534e] hover:text-[#1c1917]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="inquiry-notes" className="text-xs font-medium text-[#1c1917] block">
                        Notes
                      </label>
                      <textarea
                        id="inquiry-notes"
                        rows={3}
                        placeholder="Tell us about your channels, goals, or reference links..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-white border border-[#e7e5e4] rounded-[6px] px-3.5 py-2.5 text-sm text-[#1c1917] placeholder:text-[#78716c] focus:border-[#1c1917] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-[#1591DC] hover:bg-[#0f7bbd] active:scale-[0.99] text-white text-xs font-medium rounded-[4px] tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-all"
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
        {/* BAND 9: TRAKYO UNBOXED HAIRLINE FAQ (#faq)                                */}
        {/* ========================================================================= */}
        <section id="faq" className="bg-white py-14 sm:py-20 border-t border-[#e7e5e4] scroll-mt-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
            <Reveal>
              <div className="text-center space-y-1.5">
                <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.03em] text-[#1c1917]">
                  Frequently asked questions.
                </h2>
                <p className="text-sm text-[#57534e]">
                  Everything you need to know before getting started.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="divide-y divide-[#e7e5e4] border-y border-[#e7e5e4]">
                {faqs.map((item, i) => (
                  <div key={i}>
                    <button
                      type="button"
                      aria-expanded={activeFaq === i}
                      onClick={() => toggleFaq(i)}
                      className="w-full flex justify-between items-center py-5 text-left text-[15px] sm:text-base font-medium text-[#1c1917] hover:opacity-75 transition-opacity cursor-pointer gap-4"
                    >
                      <span>{item.q}</span>
                      <span className="text-[#1c1917] shrink-0" aria-hidden="true">
                        {activeFaq === i ? <Minus size={15} /> : <Plus size={15} />}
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
                          <div className="pb-5 pr-8 text-sm text-[#57534e] leading-relaxed">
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
        {/* BAND 10: SIGNATURE BLUE CTA BANNER                                        */}
        {/* ========================================================================= */}
        <section className="bg-white pt-4 pb-16">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
            <Reveal>
              <div className="relative rounded-[16px] bg-[#1591DC] text-white p-8 sm:p-14 overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="trakyo-bars-dark absolute inset-0 pointer-events-none" aria-hidden="true" />

                <div className="relative z-10 space-y-2.5 max-w-lg text-left">
                  <h2 className="text-[28px] sm:text-[38px] font-medium tracking-[-0.03em] leading-[1.12] text-white">
                    Turn your raw footage into paying clients.
                  </h2>
                  <p className="text-sm text-white/90 leading-relaxed">
                    Handcrafted neuro pacing, bespoke After Effects motion, and 48-hour studio delivery.
                  </p>
                </div>

                <div className="relative z-10 shrink-0 w-full md:w-auto">
                  <button
                    type="button"
                    onClick={handleCalendlyRedirect}
                    className="w-full md:w-auto px-6 py-3.5 bg-white hover:bg-[#f4f3f2] active:scale-[0.99] text-[#1c1917] text-sm font-medium rounded-[4px] inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Book a 15 Min Strategy Call</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-[#e7e5e4] bg-white py-8 px-6 md:px-12 relative z-20">
        <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/thomas_portrait.jpg"
              alt="Thomas Nguyen"
              className="w-6 h-6 rounded-full object-cover grayscale"
            />
            <p className="text-xs text-[#57534e]">
              &copy; 2026 Thomas Nguyen Studio. All rights reserved. ·{' '}
              <a
                href="/offer"
                onClick={handleOfferRedirect}
                className="hover:text-[#1c1917] text-[#1c1917] font-medium transition-colors"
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
              className="w-8 h-8 rounded-[4px] bg-[#f4f3f2] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e7e5e4] transition-colors flex items-center justify-center"
              title="X"
              aria-label="X profile"
            >
              <XLogo size={12} />
            </a>

            <a
              href="https://www.instagram.com/thomasvisualeditor/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-[4px] bg-[#f4f3f2] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e7e5e4] transition-colors flex items-center justify-center"
              title="Instagram"
              aria-label="Instagram profile"
            >
              <Instagram size={14} />
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=100063990921099"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-[4px] bg-[#f4f3f2] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e7e5e4] transition-colors flex items-center justify-center"
              title="Facebook"
              aria-label="Facebook profile"
            >
              <Facebook size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/phucxuannguyen/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-[4px] bg-[#f4f3f2] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e7e5e4] transition-colors flex items-center justify-center"
              title="LinkedIn"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={14} />
            </a>

            <a
              href="mailto:thomasnguyen.editor@gmail.com"
              className="w-8 h-8 rounded-[4px] bg-[#f4f3f2] text-[#57534e] hover:text-[#1c1917] hover:bg-[#e7e5e4] transition-colors flex items-center justify-center"
              title="Email"
              aria-label="Send email to Thomas Nguyen"
            >
              <Mail size={14} />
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
            {/* Top Bar: Counter + Title + Book Call CTA + Close */}
            <div className="w-full max-w-5xl flex items-center justify-between gap-3 text-white pt-1">
              <div className="flex items-center gap-2.5 min-w-0 text-left">
                <span className="px-2 py-0.5 rounded-[4px] bg-white/15 font-mono text-[11px] shrink-0">
                  {String((lightboxIndex >= 0 ? lightboxIndex : 0) + 1).padStart(2, '0')} /{' '}
                  {String(lightboxPool.length).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-medium text-white truncate">
                    {lightboxVideo.title}
                  </div>
                  <div className="text-[11px] text-neutral-300 truncate">
                    {lightboxVideo.author} · {lightboxVideo.metric}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCalendlyRedirect}
                  className="hidden sm:inline-flex px-3.5 py-2 rounded-[4px] bg-white hover:bg-[#f4f3f2] text-[#1c1917] text-xs font-medium items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Book a Call</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxVideo(null)}
                  aria-label="Close video lightbox"
                  className="w-9 h-9 rounded-[4px] bg-white hover:bg-[#f4f3f2] text-[#1c1917] flex items-center justify-center transition-colors cursor-pointer"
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
                className="hidden sm:flex absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-[4px] bg-white hover:bg-[#f4f3f2] text-[#1c1917] items-center justify-center transition-colors cursor-pointer"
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
                <iframe
                  key={lightboxVideo.vimeoId}
                  src={`https://player.vimeo.com/video/${lightboxVideo.vimeoId}?autoplay=1&badge=0&autopause=0&player_id=0&app_id=58479`}
                  className="w-full h-full object-cover"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  title={lightboxVideo.title}
                />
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
                className="hidden sm:flex absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 rounded-[4px] bg-white hover:bg-[#f4f3f2] text-[#1c1917] items-center justify-center transition-colors cursor-pointer"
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
                  className="px-3.5 py-2 rounded-[4px] bg-white/15 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleCalendlyRedirect}
                  className="px-4 py-2 rounded-[4px] bg-white text-[#1c1917] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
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
                  className="px-3.5 py-2 rounded-[4px] bg-white/15 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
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
