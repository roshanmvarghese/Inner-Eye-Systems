// Destructure UMD Global Objects safely
const { useState, useEffect, useRef } = React;
const {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring
} = window.Motion || {};

const {
  Camera, ShieldCheck, Eye, Cpu, Cloud, Server, Activity, Phone, Mail, MapPin,
  ChevronDown, CheckCircle2, AlertTriangle, Zap, Layers, Sliders, HardDrive,
  ArrowRight, ArrowUpRight, X, UserCheck, Bell, Smartphone, Radio, Compass,
  Laptop, Monitor, Printer, Tv, Key, Menu, Sparkles, Building2, Home,
  ShoppingBag, Factory, Send
} = window.LucideReact || {};

// ==========================================
// GLOBAL CONFIGURATION & WHATSAPP HELPERS
// ==========================================
const WHATSAPP_NUMBER = '919562540860';
const WHATSAPP_DISPLAY = '+91 95625 40860';
const OFFICE_PHONE_DISPLAY = '+91 91880 39031';
const OFFICE_PHONE_RAW = '+919188039031';
const CONTACT_EMAIL = 'contact@innereyesystems.com';

const buildWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const APPLE_EASE = [0.22, 1, 0.36, 1];

// Crisp inline WhatsApp brand icon (independent of Lucide version)
const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.08c-.24.68-1.42 1.3-1.96 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
  </svg>
);

// Apple-style Reveal Animation Wrapper
const Reveal = ({ children, className = '', delay = 0, y = 24 }) => {
  if (!motion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Reusable Section Heading
const SectionHeading = ({ eyebrow, title, highlight, description, align = 'center' }) => (
  <Reveal className={`${align === 'center' ? 'text-center mx-auto' : 'text-left'} max-w-3xl space-y-4 mb-12 sm:mb-16`}>
    <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-sky-300 text-[11px] font-medium tracking-[0.16em] uppercase`}>
      <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
      <span>{eyebrow}</span>
    </div>
    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.025em] text-white leading-[1.12]">
      {title}{' '}
      {highlight ? (
        <span className="bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">
          {highlight}
        </span>
      ) : null}
    </h2>
    {description ? (
      <p className="text-slate-400 text-sm sm:text-base lg:text-lg leading-relaxed">
        {description}
      </p>
    ) : null}
  </Reveal>
);

// ==========================================
// 0. TOP SCROLL PROGRESS BAR
// ==========================================
const ScrollProgressBar = () => {
  if (!useScroll || !useSpring || !motion) return null;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 origin-left z-[60] pointer-events-none"
    />
  );
};

// ==========================================
// 1. MODERN GLASSMORPHIC NAVBAR WITH LOGO
// ==========================================
const Navbar = ({ onOpenDrawer }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: '#products-services', label: 'Services' },
    { href: '#optics', label: 'Optics' },
    { href: '#command-hub', label: 'Live Hub' },
    { href: '#solutions', label: 'Solutions' },
    { href: '#calculator', label: 'Calculator' },
    { href: '#comparison', label: 'Compare' },
    { href: '#faq', label: 'FAQ' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#05070B]/85 backdrop-blur-2xl border-b border-white/[0.08] py-2.5 shadow-2xl shadow-black/60'
            : 'bg-gradient-to-b from-[#05070B]/85 via-[#05070B]/40 to-transparent py-3.5 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">

          {/* Custom Logo + Wordmark */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl p-[1px] bg-gradient-to-br from-sky-400/60 via-cyan-400/20 to-white/10 shadow-lg shadow-sky-500/10 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-[11px] overflow-hidden bg-[#05070B]">
                <img
                  src="./assets/logo.jpg"
                  alt="Inner Eye Systems Logo"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
            <div className="leading-tight">
              <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white block">
                Inner Eye <span className="text-sky-400">Systems</span>
              </span>
              <span className="text-[10px] tracking-[0.14em] uppercase text-slate-400 block">
                Security &amp; IT • Kottayam
              </span>
            </div>
          </a>

          {/* Desktop Capsule Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 bg-white/[0.04] border border-white/[0.08] rounded-full p-1 backdrop-blur-xl">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onOpenDrawer('General Security & IT Consultation')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs tracking-tight shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Consult on WhatsApp</span>
            </button>

            {/* Mobile Hamburger Button (44x44 touch target) */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-slate-200 hover:text-white active:scale-95 transition-all"
            >
              {mobileMenuOpen ? (
                X ? <X className="w-5 h-5" /> : '✕'
              ) : (
                Menu ? <Menu className="w-5 h-5" /> : '☰'
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Full-Width Glass Navigation Drawer */}
      {AnimatePresence && (
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: APPLE_EASE }}
              className="fixed inset-x-0 top-[68px] bottom-0 z-40 lg:hidden bg-[#05070B]/95 backdrop-blur-2xl border-t border-white/[0.08] px-5 py-6 overflow-y-auto flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-base font-medium text-slate-100 active:bg-white/[0.08]"
                  >
                    <span>{link.label}</span>
                    {ArrowRight ? <ArrowRight className="w-4 h-4 text-slate-500" /> : null}
                  </motion.a>
                ))}
              </div>

              <div className="pt-6 space-y-3 border-t border-white/[0.08] mt-6">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDrawer('General Security & IT Consultation');
                  }}
                  className="w-full py-4 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2.5 shadow-xl shadow-emerald-500/20 active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Request Consultation via WhatsApp</span>
                </button>
                <a
                  href={`tel:${OFFICE_PHONE_RAW}`}
                  className="w-full py-3.5 rounded-2xl bg-white/[0.05] border border-white/[0.1] text-slate-200 font-medium text-sm flex items-center justify-center gap-2"
                >
                  {Phone ? <Phone className="w-4 h-4 text-sky-400" /> : null}
                  <span>Call Office: {OFFICE_PHONE_DISPLAY}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );
};

// ==========================================
// 2. HERO SECTION (APPLE SCROLL MORPH, ZERO BUTTONS)
// ==========================================
const HeroSection = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll
    ? useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
      })
    : { scrollYProgress: { get: () => 0 } };

  const smoothProgress = useSpring
    ? useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
    : scrollYProgress;

  // Image 1 -> Image 2 Apple-style cross-morph
  const img1Opacity = useTransform ? useTransform(smoothProgress, [0, 0.38, 0.56], [1, 0.85, 0]) : 1;
  const img1Scale = useTransform ? useTransform(smoothProgress, [0, 0.56], [1.02, 1.12]) : 1;

  const img2Opacity = useTransform ? useTransform(smoothProgress, [0.42, 0.64, 1], [0, 1, 1]) : 0;
  const img2Scale = useTransform ? useTransform(smoothProgress, [0.42, 0.85], [1.06, 1]) : 1;

  // Stage 1 Typography
  const stage1Opacity = useTransform ? useTransform(smoothProgress, [0, 0.28, 0.44], [1, 1, 0]) : 1;
  const stage1Y = useTransform ? useTransform(smoothProgress, [0, 0.44], [0, -32]) : 0;

  // Stage 2 Capability Dock (sits cleanly at bottom so it never covers hero-camera-hud.jpg baked artwork)
  const stage2Opacity = useTransform ? useTransform(smoothProgress, [0.54, 0.72, 1], [0, 1, 1]) : 0;
  const stage2Y = useTransform ? useTransform(smoothProgress, [0.54, 0.76], [28, 0]) : 28;

  // Scroll Cue fades out once user scrolls
  const scrollHintOpacity = useTransform ? useTransform(smoothProgress, [0, 0.14], [1, 0]) : 1;

  return (
    <section ref={containerRef} className="relative h-[225vh] bg-[#05070B]">
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between">

        {/* Layered Background Photography */}
        <div className="absolute inset-0 pointer-events-none select-none">

          {/* Hero Image 1: Precision Optical Close-up */}
          <motion.div
            style={{ opacity: img1Opacity, scale: img1Scale }}
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <img
              src="./assets/hero-camera-closeup.jpg"
              alt="Inner Eye Systems 4K CCTV Camera Optics"
              className="w-full h-full object-cover object-[72%_center] sm:object-center brightness-[0.86] contrast-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05070B]/95 via-[#05070B]/65 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-[#05070B]/65" />
          </motion.div>

          {/* Hero Image 2: Smart Surveillance Cyber Ecosystem */}
          <motion.div
            style={{ opacity: img2Opacity, scale: img2Scale }}
            className="absolute inset-0 w-full h-full will-change-transform bg-[#030A18] flex items-center justify-center pt-14 pb-28 sm:pt-16 sm:pb-32 px-2 sm:px-6"
          >
            <img
              src="./assets/hero-camera-hud.jpg"
              alt="Inner Eye Systems Smart Protection Architecture"
              className="w-full h-full max-w-7xl object-contain object-center rounded-2xl brightness-[0.98] contrast-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-[#05070B]/60 pointer-events-none" />
            <div className="absolute inset-0 hero-vignette opacity-60 pointer-events-none" />
          </motion.div>

        </div>

        {/* STAGE 1 CONTENT (0% -> 44% scroll) — ZERO BUTTONS */}
        <div className="relative z-10 flex-1 max-w-7xl mx-auto w-full px-5 sm:px-8 flex items-center pointer-events-none">
          <motion.div
            style={{ opacity: stage1Opacity, y: stage1Y }}
            className="max-w-2xl space-y-5 sm:space-y-6 pt-12 sm:pt-0"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-sky-300">
                Optical Surveillance Engineering
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.03em] text-white leading-[1.04]">
              Uncompromising{' '}
              <span className="bg-gradient-to-r from-sky-300 via-cyan-200 to-blue-400 bg-clip-text text-transparent">
                Optical Vigilance.
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-slate-300 leading-relaxed max-w-xl">
              Sony STARVIS™ 4K imaging, neural edge intelligence, and all-weather anodized protection — engineered for uninterrupted clarity day and night.
            </p>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-2 max-w-lg">
              <div className="px-3 sm:px-4 py-3 rounded-2xl glass-surface">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Resolution</span>
                <span className="font-display font-bold text-white text-xs sm:text-sm mt-0.5 block">4K UHD • f/1.0</span>
              </div>
              <div className="px-3 sm:px-4 py-3 rounded-2xl glass-surface">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Night Optics</span>
                <span className="font-display font-bold text-sky-300 text-xs sm:text-sm mt-0.5 block">0.0005 Lux</span>
              </div>
              <div className="px-3 sm:px-4 py-3 rounded-2xl glass-surface">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">AI Filter</span>
                <span className="font-display font-bold text-emerald-300 text-xs sm:text-sm mt-0.5 block">98.9% Match</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* STAGE 2 BOTTOM CAPABILITY BAR (54% -> 100% scroll) — ZERO BUTTONS */}
        <motion.div
          style={{ opacity: stage2Opacity, y: stage2Y }}
          className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 pb-6 sm:pb-10 pointer-events-none"
        >
          <div className="glass-surface rounded-2xl sm:rounded-3xl p-3.5 sm:p-5 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 shadow-2xl shadow-black/70">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300 shrink-0">
                {Activity ? <Activity className="w-4 h-4" /> : null}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-white truncate">Motion Detection</p>
                <p className="text-[11px] text-slate-400 truncate">Instant mobile alerts</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                {Eye ? <Eye className="w-4 h-4" /> : null}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-white truncate">ColorVu Night</p>
                <p className="text-[11px] text-slate-400 truncate">Full-color low light</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-300 shrink-0">
                {ShieldCheck ? <ShieldCheck className="w-4 h-4" /> : null}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-white truncate">24/7 Protection</p>
                <p className="text-[11px] text-slate-400 truncate">Active defense grid</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-300 shrink-0">
                {Cloud ? <Cloud className="w-4 h-4" /> : null}
              </div>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-white truncate">Secure Storage</p>
                <p className="text-[11px] text-slate-400 truncate">NVR + encrypted cloud</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* SCROLL PROMPT INDICATOR (NO BUTTONS) */}
        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="absolute bottom-5 inset-x-0 z-10 flex flex-col items-center justify-center gap-1.5 text-slate-300 pointer-events-none"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-sky-300/90">
            Scroll to transition
          </span>
          <div className="animate-bounce text-sky-400">
            {ChevronDown ? <ChevronDown className="w-4 h-4" /> : null}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

// ==========================================
// 3. ARCHITECTURAL TRUST METRICS BAR
// ==========================================
const TrustMetricsStrip = () => {
  const stats = [
    { value: '4,600+', label: 'Systems Deployed', sub: 'Across Kottayam & Kerala' },
    { value: '99.98%', label: 'Uptime Reliability', sub: 'Hybrid UPS & cloud sync' },
    { value: '< 15 Min', label: 'Rapid Response', sub: 'Local Kottayam support' },
    { value: '8 Core', label: 'Tech Verticals', sub: 'Security, Access & IT' }
  ];

  return (
    <section className="relative bg-[#070A11] border-y border-white/[0.06] py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.06} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-sky-300">{stat.label}</div>
              <div className="text-xs text-slate-500">{stat.sub}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// ==========================================
// 4. PRODUCTS & SERVICES (FILTERABLE + THUMBNAILS)
// ==========================================
const ProductsServices = ({ onConsultService }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Solutions (8)' },
    { id: 'security', label: 'Surveillance & Safety' },
    { id: 'access', label: 'Access & Automation' },
    { id: 'it', label: 'IT & LED Displays' }
  ];

  const items = [
    {
      title: 'CCTV Surveillance Systems',
      category: 'security',
      desc: '4K AI IP camera installations, ColorVu full-color night vision, NVR recording, and encrypted mobile live streaming.',
      image: './assets/cctv-service.jpg',
      icon: Camera || Eye,
      tag: 'Surveillance',
      badge: '4K AI ColorVu'
    },
    {
      title: 'Intercom Solutions',
      category: 'access',
      desc: 'Crystal-clear IP audio & video intercom networks for luxury residences, apartments, and multi-floor offices.',
      image: './assets/intercom-service.jpg',
      icon: Phone || Radio,
      tag: 'Communication',
      badge: 'IP & EPABX'
    },
    {
      title: 'Attendance & Access Control',
      category: 'access',
      desc: 'Biometric fingerprint readers, AI facial recognition terminals, RFID turnstiles, and automated payroll attendance logs.',
      image: './assets/access-control-service.jpg',
      icon: UserCheck || Key,
      tag: 'Access Control',
      badge: 'Biometric & RFID'
    },
    {
      title: 'Laptops & Desktops',
      category: 'it',
      desc: 'New business & workstation sales, NVMe/RAM performance upgrades, custom builds, and Annual Maintenance (AMC).',
      image: './assets/laptop-desktop-service.jpg',
      icon: Laptop || Monitor,
      tag: 'IT Hardware',
      badge: 'Sales, Upgrades & AMC'
    },
    {
      title: 'Printers & Accessories',
      category: 'it',
      desc: 'High-yield monochrome & color office printers, genuine cartridges, toners, network print setup, and repairs.',
      image: './assets/printer-service.jpg',
      icon: Printer || HardDrive,
      tag: 'Print Solutions',
      badge: 'Sales & Service'
    },
    {
      title: 'LED Display Boards',
      category: 'it',
      desc: 'High-brightness commercial LED signage, storefront scrolling boards, indoor digital menus, and video walls.',
      image: './assets/led-board-service.jpg',
      icon: Tv || Monitor,
      tag: 'Digital Signage',
      badge: 'Indoor & Outdoor'
    },
    {
      title: 'Video Door Phones',
      category: 'security',
      desc: 'HD touchscreen indoor monitors, infrared doorbell cameras, two-way talk, and smartphone remote gate unlock.',
      image: './assets/video-doorphone-service.jpg',
      icon: Smartphone || Bell,
      tag: 'Smart Entry',
      badge: 'Mobile App Unlock'
    },
    {
      title: 'Remote Gate Systems',
      category: 'access',
      desc: 'Heavy-duty automated sliding & swing gate motors, boom barriers, safety photocells, and long-range remotes.',
      image: './assets/remote-gate-service.jpg',
      icon: Zap || ShieldCheck,
      tag: 'Gate Automation',
      badge: 'Italian & German Motors'
    }
  ];

  const visibleItems = selectedCategory === 'all'
    ? items
    : items.filter((item) => item.category === selectedCategory);

  return (
    <section id="products-services" className="py-20 sm:py-28 bg-[#05070B] relative overflow-hidden">
      <div className="absolute top-24 right-0 w-[420px] h-[420px] bg-sky-500/[0.06] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-12 left-0 w-[380px] h-[380px] bg-indigo-500/[0.06] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <SectionHeading
          eyebrow="Products & Services"
          title="Our Sales & Services"
          highlight="Expertise"
          description="From intelligent 4K CCTV and automated gates to enterprise IT hardware and LED signage — engineered and supported end-to-end across Kerala."
        />

        {/* Animated Category Filter Pills */}
        <Reveal className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-4 py-2.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  active ? 'text-slate-950 font-semibold' : 'text-slate-400 hover:text-white bg-white/[0.03] border border-white/[0.06]'
                }`}
              >
                {active && motion ? (
                  <motion.span
                    layoutId="serviceFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                ) : null}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Responsive Product & Service Grid */}
        {AnimatePresence ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: APPLE_EASE }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {visibleItems.map((item) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25, ease: APPLE_EASE }}
                    className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between group"
                  >
                    <div>
                      {/* Modern 16:9 Thumbnail */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080C14] via-[#080C14]/25 to-transparent" />

                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#05070B]/75 border border-white/[0.12] backdrop-blur-md text-[10px] font-medium tracking-wider uppercase text-sky-200">
                          {item.tag}
                        </span>

                        <div className="absolute bottom-3 right-3 w-9 h-9 rounded-xl bg-white/[0.12] border border-white/[0.2] backdrop-blur-md flex items-center justify-center text-sky-200 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors duration-300">
                          {IconComp ? <IconComp className="w-4 h-4" /> : null}
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-5 space-y-2">
                        <h3 className="font-display text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-slate-400 text-xs sm:text-[13px] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    {/* Footer Action Strip */}
                    <div className="px-5 pb-5 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-slate-400 truncate">
                        {item.badge}
                      </span>
                      <button
                        type="button"
                        onClick={() => onConsultService(item.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 shrink-0 py-1 px-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 transition-colors"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5" />
                        <span>Enquire</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        ) : null}

      </div>
    </section>
  );
};

// ==========================================
// 5. HARDWARE ANATOMY (INTERACTIVE INSPECTOR)
// ==========================================
const HardwareAnatomy = () => {
  const [activeHotspot, setActiveHotspot] = useState(0);

  const hotspots = [
    {
      id: 0,
      shortName: 'Sensor',
      title: 'Sony STARVIS™ 2 4K Sensor',
      pos: 'top-[42%] left-[48%]',
      desc: 'Back-illuminated ultra-sensitive CMOS sensor capturing crisp uncompressed 4K footage at 60fps with minimal motion blur.',
      specs: ['3840 × 2160 True 4K', '0.0005 Lux Sensitivity', '120dB True WDR']
    },
    {
      id: 1,
      shortName: 'Neural NPU',
      title: 'Dedicated AI NPU Chipset',
      pos: 'top-[52%] left-[36%]',
      desc: 'Edge deep-learning processor engineered for sub-15ms human body classification, vehicle tracking, and ANPR plate reads.',
      specs: ['4.0 TOPS Edge Compute', '< 15ms Detection Latency', '98.9% False-Alert Filter']
    },
    {
      id: 2,
      shortName: 'ColorVu',
      title: 'ColorVu f/1.0 Night Matrix',
      pos: 'top-[38%] left-[56%]',
      desc: 'Super-aperture optical glass paired with balanced warm supplemental illumination for rich full-color video in near-zero light.',
      specs: ['f/1.0 Super Aperture', '3000K Smart Warm Fill', 'True Color Fidelity']
    },
    {
      id: 3,
      shortName: 'Armor',
      title: 'All-Weather Vandal Housing',
      pos: 'top-[28%] left-[42%]',
      desc: 'Die-cast aluminum enclosure rated IP67 against heavy Kerala monsoon rains and IK10 physical impact protection.',
      specs: ['IP67 Monsoon Sealed', 'IK10 Vandal Resistance', '6kV Surge Protection']
    }
  ];

  const current = hotspots[activeHotspot];

  return (
    <section id="optics" className="py-20 sm:py-28 bg-[#070A11] border-t border-white/[0.06] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="Hardware Precision"
          title="The Anatomy of"
          highlight="Optical Excellence"
          description="Tap any component marker to inspect the sensor, neural silicon, and weatherproof chassis inside an Inner Eye camera."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">

          {/* Interactive Camera Visual */}
          <Reveal className="lg:col-span-7 relative aspect-[16/11] sm:aspect-[16/10] rounded-3xl overflow-hidden glass-card p-2.5">
            <div className="relative w-full h-full rounded-2xl overflow-hidden">
              <img
                src="./assets/hero-camera-closeup.jpg"
                alt="Inner Eye Hardware Breakdown"
                className="w-full h-full object-cover object-center brightness-[0.9] contrast-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/85 via-transparent to-[#05070B]/30 pointer-events-none" />

              {hotspots.map((spot) => {
                const isSelected = activeHotspot === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    aria-label={`Inspect ${spot.title}`}
                    onClick={() => setActiveHotspot(spot.id)}
                    className={`absolute ${spot.pos} -translate-x-1/2 -translate-y-1/2 z-20 p-2 focus:outline-none`}
                  >
                    <span className={`relative flex h-8 w-8 items-center justify-center transition-transform duration-300 ${isSelected ? 'scale-125' : 'hover:scale-110'}`}>
                      {isSelected ? (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-60" />
                      ) : null}
                      <span
                        className={`relative inline-flex rounded-full h-7 w-7 items-center justify-center text-xs font-bold shadow-xl transition-colors ${
                          isSelected
                            ? 'bg-sky-400 text-slate-950 ring-4 ring-sky-400/25'
                            : 'bg-[#05070B]/85 border border-white/40 text-white'
                        }`}
                      >
                        {spot.id + 1}
                      </span>
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-[#05070B]/80 border border-white/[0.1] backdrop-blur-md text-[11px] text-slate-300">
                Select point 1–4 to inspect specs
              </div>
            </div>
          </Reveal>

          {/* Inspector Card + Mobile-Friendly Selector Tabs */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-4 gap-2">
              {hotspots.map((spot) => {
                const isSelected = activeHotspot === spot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot.id)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-white text-slate-950 font-semibold shadow-lg'
                        : 'bg-white/[0.04] text-slate-400 border border-white/[0.08] hover:text-white'
                    }`}
                  >
                    0{spot.id + 1} • {spot.shortName}
                  </button>
                );
              })}
            </div>

            {AnimatePresence && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHotspot}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: APPLE_EASE }}
                  className="glass-card rounded-3xl p-6 sm:p-8 space-y-5"
                >
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <span className="text-xs font-medium tracking-wider uppercase text-sky-300">
                      Module 0{current.id + 1}
                    </span>
                    {Cpu ? <Cpu className="w-5 h-5 text-sky-400" /> : null}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {current.title}
                  </h3>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {current.desc}
                  </p>

                  <div className="space-y-2.5 pt-2">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold block">
                      Key Specifications
                    </span>
                    {current.specs.map((spec) => (
                      <div key={spec} className="flex items-center gap-2.5 text-sm text-slate-200">
                        {CheckCircle2 ? <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" /> : null}
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

// ==========================================
// 6. BENTO ECOSYSTEM GRID
// ==========================================
const BentoGrid = () => {
  return (
    <section id="ecosystem" className="py-20 sm:py-28 bg-[#05070B] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="Intelligent Architecture"
          title="Built for Modern Security"
          highlight="Demands"
          description="Four core engineering pillars that transform passive recording into an active, self-defending property shield."
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

          {/* Card 1 */}
          <Reveal delay={0.04} className="md:col-span-7 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[280px] relative overflow-hidden group">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-sky-500/[0.08] rounded-full blur-[80px] pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300">
                {Cpu ? <Cpu className="w-5 h-5" /> : null}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                AI Human &amp; Vehicle Classification
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
                Eliminate false alerts from monsoon rain, moving trees, shadows, and pets. Edge neural processing recognizes people and ANPR license plates instantly.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-white/[0.06] flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                {CheckCircle2 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : null}
                98.9% False-Trigger Reduction
              </span>
              <span className="inline-flex items-center gap-1.5">
                {CheckCircle2 ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : null}
                ANPR Vehicle Recognition
              </span>
            </div>
          </Reveal>

          {/* Card 2 */}
          <Reveal delay={0.1} className="md:col-span-5 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[280px]">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-cyan-500/15 border border-cyan-400/25 flex items-center justify-center text-cyan-300">
                {Eye ? <Eye className="w-5 h-5" /> : null}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                ColorVu True-Night Optics
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Replace grainy monochrome infrared video with vivid, true-to-life color detail even in 0.0005 Lux near-total darkness.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <span className="text-slate-500 uppercase tracking-wider">Sensitivity</span>
              <span className="font-semibold text-sky-300">0.0005 Lux Full Color</span>
            </div>
          </Reveal>

          {/* Card 3 */}
          <Reveal delay={0.14} className="md:col-span-5 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[280px]">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-rose-500/15 border border-rose-400/25 flex items-center justify-center text-rose-300">
                {Bell ? <Bell className="w-5 h-5" /> : null}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Active Siren &amp; Strobe Defense
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Stop intrusions before they escalate. Perimeter breaches automatically trigger red/blue strobe warnings and a 105dB acoustic alert.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs">
              <span className="text-slate-500 uppercase tracking-wider">Deterrence</span>
              <span className="font-semibold text-rose-300">105 dB + Dual Strobe</span>
            </div>
          </Reveal>

          {/* Card 4 */}
          <Reveal delay={0.18} className="md:col-span-7 glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[280px]">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-300">
                {Cloud ? <Cloud className="w-5 h-5" /> : null}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                Triple-Layer Encrypted Hybrid Storage
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
                Critical evidence stays safe even during tampering or power failure via synchronized local NVR surveillance drives, camera microSD buffers, and offsite cloud sync.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-white/[0.06] grid grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Layer 01</span>
                <span className="font-semibold text-white">Local NVR Array</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Layer 02</span>
                <span className="font-semibold text-sky-300">Cloud Offsite Sync</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block">Layer 03</span>
                <span className="font-semibold text-emerald-300">Onboard SD Buffer</span>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

// ==========================================
// 7. LIVE SURVEILLANCE COMMAND HUB (SIMULATOR)
// ==========================================
const LiveCommandCenter = () => {
  const [activeCam, setActiveCam] = useState('cam1');
  const [mode, setMode] = useState('ai');
  const [isAlertActive, setIsAlertActive] = useState(false);

  const cameras = [
    { id: 'cam1', name: 'CAM-01 • Front Gate ANPR', location: 'Main Entrance Barrier' },
    { id: 'cam2', name: 'CAM-02 • Lobby Reception', location: 'Executive Foyer' },
    { id: 'cam3', name: 'CAM-03 • Warehouse Bay', location: 'Loading Perimeter' },
    { id: 'cam4', name: 'CAM-04 • Server Vault', location: 'Restricted Access' }
  ];

  const modes = [
    { id: 'color', label: 'Daylight 4K' },
    { id: 'night', label: 'ColorVu Night' },
    { id: 'thermal', label: 'Thermal' },
    { id: 'ai', label: 'AI Bounding Box' }
  ];

  return (
    <section id="command-hub" className="py-20 sm:py-28 bg-[#070A11] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="Interactive Console"
          title="Experience the"
          highlight="Live Command Hub"
          description="Switch camera channels, toggle optical imaging modes, and simulate an active intrusion alert in real time."
        />

        <Reveal className="rounded-3xl bg-[#0A0E17] border border-white/[0.1] shadow-2xl shadow-black/80 overflow-hidden">

          {/* Top Console Bar (Mobile Responsive Wrap) */}
          <div className="px-4 sm:px-6 py-4 bg-[#060910] border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Stream
              </span>
              <span className="text-slate-300 font-medium">4K UHD • 60 FPS • 12ms Latency</span>
            </div>

            {/* Mode Switcher Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-white/[0.03] p-1 rounded-xl border border-white/[0.08]">
              {modes.map((m) => {
                const active = mode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`relative px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors shrink-0 ${
                      active ? 'text-slate-950 font-semibold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {active && motion ? (
                      <motion.span
                        layoutId="hubModePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-sky-400"
                      />
                    ) : null}
                    <span className="relative z-10">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Video Stage */}
          <div className="relative h-[280px] sm:h-[420px] lg:h-[480px] bg-black overflow-hidden">
            <img
              src="./assets/hero-camera-hud.jpg"
              alt="Simulated Surveillance Stream"
              className={`w-full h-full object-cover transition-all duration-700 ${
                mode === 'night'
                  ? 'brightness-125 contrast-125 saturate-150 hue-rotate-15'
                  : mode === 'thermal'
                  ? 'brightness-150 contrast-200 invert sepia saturate-[4]'
                  : mode === 'ai'
                  ? 'brightness-90 contrast-110'
                  : 'brightness-100'
              }`}
            />

            <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400 to-transparent animate-scan-sweep pointer-events-none" />

            {/* AI Target Bounding Boxes */}
            {(mode === 'ai' || isAlertActive) && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[32%] left-[18%] sm:left-[28%] w-24 sm:w-36 h-32 sm:h-48 border-2 border-sky-400 rounded-lg bg-sky-400/10 animate-pulse">
                  <div className="absolute -top-6 left-0 bg-sky-400 text-slate-950 font-mono font-bold text-[9px] sm:text-[10px] px-2 py-0.5 rounded whitespace-nowrap">
                    HUMAN • 99.4%
                  </div>
                </div>

                <div className="absolute top-[48%] right-[12%] sm:left-[62%] sm:right-auto w-28 sm:w-44 h-20 sm:h-28 border-2 border-emerald-400 rounded-lg bg-emerald-400/10">
                  <div className="absolute -top-6 left-0 bg-emerald-400 text-slate-950 font-mono font-bold text-[9px] sm:text-[10px] px-2 py-0.5 rounded whitespace-nowrap">
                    VEHICLE • KL-05
                  </div>
                </div>
              </div>
            )}

            {/* Intrusion Alarm Overlay */}
            {isAlertActive && (
              <div className="absolute inset-0 bg-rose-600/20 flex items-center justify-center p-4 pointer-events-none">
                <div className="bg-rose-600/95 backdrop-blur-md text-white text-xs sm:text-base font-bold px-4 sm:px-6 py-3 rounded-2xl shadow-2xl border border-white/40 flex items-center gap-2.5 text-center">
                  {AlertTriangle ? <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 animate-bounce" /> : null}
                  <span>INTRUSION DETECTED • ACTIVE STROBE TRIGGERED</span>
                </div>
              </div>
            )}

            {/* Top-Left Live Feed Badge */}
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#05070B]/85 px-3 sm:px-4 py-2 rounded-xl border border-white/[0.12] backdrop-blur-md">
              <div className="text-[11px] font-semibold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span>REC • {cameras.find((c) => c.id === activeCam)?.name}</span>
              </div>
            </div>
          </div>

          {/* Bottom Toolbar: Camera Switcher + Alarm Test */}
          <div className="p-4 sm:p-5 bg-[#060910] border-t border-white/[0.08] space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {cameras.map((cam) => {
                const selected = activeCam === cam.id;
                return (
                  <button
                    key={cam.id}
                    type="button"
                    onClick={() => setActiveCam(cam.id)}
                    className={`p-3 rounded-xl text-left transition-all border ${
                      selected
                        ? 'bg-sky-500/15 border-sky-400/50 text-white'
                        : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-white hover:border-white/[0.15]'
                    }`}
                  >
                    <span className="block font-semibold text-xs text-sky-300">{cam.name}</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">{cam.location}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
              <p className="text-xs text-slate-400">
                Active deterrent sirens &amp; instant WhatsApp/app alerts can be tested directly on site during installation.
              </p>
              <button
                type="button"
                onClick={() => setIsAlertActive((prev) => !prev)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 shrink-0 ${
                  isAlertActive
                    ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                    : 'bg-white/[0.06] text-slate-100 border border-white/[0.12] hover:bg-white/[0.12]'
                }`}
              >
                {Bell ? <Bell className="w-4 h-4" /> : null}
                <span>{isAlertActive ? 'Reset Intrusion Alarm' : 'Simulate Intrusion Alarm'}</span>
              </button>
            </div>
          </div>

        </Reveal>
      </div>
    </section>
  );
};

// ==========================================
// 8. TAILORED INDUSTRY SOLUTIONS
// ==========================================
const IndustrySolutions = ({ onConsultService }) => {
  const [activeTab, setActiveTab] = useState('villas');

  const solutions = {
    villas: {
      title: 'Luxury Villas & Residential Estates',
      image: './assets/remote-gate-service.jpg',
      desc: 'Discreet perimeter cameras, smartphone video door phones, intercoms, and remote sliding gate automation with full family privacy zones.',
      features: [
        'Invisible Perimeter Line-Crossing Detection',
        'Privacy Zone Masking for Courtyards & Bedrooms',
        'Video Door Phone + Remote Gate Mobile Unlock',
        'Battery UPS Backup for Monsoon Power Outages'
      ],
      stats: '3,200+ Homes Secured in Kerala'
    },
    retail: {
      title: 'Commercial Retail & Showrooms',
      image: './assets/led-board-service.jpg',
      desc: 'High-clarity checkout counter surveillance, vibrant storefront LED display boards, and multi-branch mobile viewing from anywhere.',
      features: [
        '4K Checkout Counter & Cash Register Coverage',
        'Custom Storefront LED Display Signage',
        'Customer Footfall & Parking Bay Monitoring',
        'Centralized Multi-Branch Cloud Access'
      ],
      stats: '850+ Retail Outlets Protected'
    },
    corporate: {
      title: 'Corporate Offices & IT Campuses',
      image: './assets/access-control-service.jpg',
      desc: 'Biometric & facial attendance machines, office intercoms, enterprise laptops/desktops, managed printers, and interior dome arrays.',
      features: [
        'Biometric & RFID Attendance Payroll Sync',
        'Restricted Server Room Access Control',
        'Workstations, Laptops & Managed Print AMC',
        '24/7 Reception & Multi-Monitor Security Desk'
      ],
      stats: '420+ Corporate Campuses Equipped'
    },
    industrial: {
      title: 'Factories, Warehouses & Yards',
      image: './assets/cctv-service.jpg',
      desc: 'Long-range optical PTZ tracking, ANPR loading dock vehicle logs, thermal heat-spike alerts, and automated boom barriers.',
      features: [
        'Long-Range 360° Optical Zoom PTZ Coverage',
        'ANPR Truck & Gate Entry Logging',
        'IP67 Corrosion & Monsoon-Proof Housings',
        'Automated Boom Barriers & Perimeter Sirens'
      ],
      stats: '190+ Industrial Sites Operational'
    }
  };

  const tabs = [
    { id: 'villas', label: 'Villas & Homes', icon: Home },
    { id: 'retail', label: 'Retail & Stores', icon: ShoppingBag },
    { id: 'corporate', label: 'Corporate Offices', icon: Building2 },
    { id: 'industrial', label: 'Factories & Yards', icon: Factory }
  ];

  const activeData = solutions[activeTab];

  return (
    <section id="solutions" className="py-20 sm:py-28 bg-[#05070B] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="Tailored Architecture"
          title="Custom Security For"
          highlight="Every Environment"
          description="Every building has distinct blind spots, lighting profiles, and access requirements. Select your sector to inspect our blueprint."
        />

        {/* Animated Segmented Controls */}
        <Reveal className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-10">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2.5 rounded-full text-xs font-medium whitespace-nowrap flex items-center gap-2 transition-colors shrink-0 ${
                  active ? 'text-slate-950 font-semibold' : 'text-slate-400 hover:text-white bg-white/[0.03] border border-white/[0.08]'
                }`}
              >
                {active && motion ? (
                  <motion.span
                    layoutId="industryTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                ) : null}
                {TabIcon ? <TabIcon className="w-3.5 h-3.5 relative z-10" /> : null}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Active Industry Card */}
        {AnimatePresence && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: APPLE_EASE }}
              className="glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-medium">
                  {ShieldCheck ? <ShieldCheck className="w-3.5 h-3.5" /> : null}
                  <span>{activeData.stats}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                  {activeData.title}
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {activeData.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {activeData.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                      {CheckCircle2 ? <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" /> : null}
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onConsultService(activeData.title)}
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs sm:text-sm transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Consult for {tabs.find((t) => t.id === activeTab)?.label}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-white/[0.1] bg-slate-900">
                  <img
                    src={activeData.image}
                    alt={activeData.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-[#05070B]/80 border border-white/[0.1] backdrop-blur-md text-xs text-slate-200 flex items-center justify-between">
                    <span>Kottayam &amp; Kerala Deployment</span>
                    <span className="text-sky-300 font-semibold">Custom Blueprint</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

      </div>
    </section>
  );
};

// ==========================================
// 9. SMART SYSTEM & STORAGE CALCULATOR
// ==========================================
const SecurityCalculator = () => {
  const [propertyType, setPropertyType] = useState('villa');
  const [sqft, setSqft] = useState(2500);
  const [entryPoints, setEntryPoints] = useState(4);
  const [retentionDays, setRetentionDays] = useState(30);

  const propertyTypes = [
    { id: 'villa', label: 'Villa / Home' },
    { id: 'retail', label: 'Retail Store' },
    { id: 'office', label: 'Office Suite' },
    { id: 'industrial', label: 'Factory / Yard' }
  ];

  const calculateSpecs = () => {
    let baseCam = Math.ceil(sqft / 500) + Math.ceil(entryPoints * 0.8);
    if (propertyType === 'industrial') baseCam = Math.ceil(sqft / 750) + entryPoints;

    const camCount = Math.max(4, Math.min(64, baseCam));
    const nvrChannels = camCount <= 8 ? 8 : camCount <= 16 ? 16 : camCount <= 32 ? 32 : 64;
    const storageTb = Math.max(2, Math.ceil((camCount * 0.15 * retentionDays) / 2) * 2);

    return { camCount, nvrChannels, storageTb };
  };

  const { camCount, nvrChannels, storageTb } = calculateSpecs();
  const activeTypeLabel = propertyTypes.find((t) => t.id === propertyType)?.label || 'Property';

  const calculatorWhatsAppUrl = buildWhatsAppUrl(
    `Hello Inner Eye Systems, I calculated a custom security estimate on your website and would like a consultation:\n\n` +
      `• Property Type: ${activeTypeLabel}\n` +
      `• Coverage Area: ${sqft.toLocaleString()} sq.ft\n` +
      `• Entry / Access Points: ${entryPoints}\n` +
      `• Backup Retention: ${retentionDays} Days\n` +
      `• Estimated Setup: ${camCount} Cameras | ${nvrChannels}-Ch 4K NVR | ${storageTb} TB Storage\n\n` +
      `Please share pricing and survey availability.`
  );

  return (
    <section id="calculator" className="py-20 sm:py-28 bg-[#070A11] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="Interactive Estimator"
          title="Coverage & System"
          highlight="Calculator"
          description="Configure your property dimensions and backup retention below to estimate cameras, NVR channels, and storage — then send it straight to WhatsApp."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* Controls */}
          <Reveal className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                1. Property Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {propertyTypes.map((type) => {
                  const active = propertyType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setPropertyType(type.id)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all ${
                        active
                          ? 'bg-white text-slate-950 font-semibold shadow-md'
                          : 'bg-white/[0.03] text-slate-400 border border-white/[0.08] hover:text-white'
                      }`}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs sm:text-sm">
                <span className="text-slate-300 font-medium">2. Coverage Area</span>
                <span className="font-semibold text-sky-300">{sqft.toLocaleString()} sq.ft</span>
              </div>
              <input
                type="range"
                min="500"
                max="25000"
                step="250"
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="modern-slider"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs sm:text-sm">
                <span className="text-slate-300 font-medium">3. Entry &amp; Access Gates / Doors</span>
                <span className="font-semibold text-sky-300">{entryPoints} Points</span>
              </div>
              <input
                type="range"
                min="1"
                max="16"
                step="1"
                value={entryPoints}
                onChange={(e) => setEntryPoints(Number(e.target.value))}
                className="modern-slider"
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs sm:text-sm">
                <span className="text-slate-300 font-medium">4. Footage Retention Duration</span>
                <span className="font-semibold text-sky-300">{retentionDays} Days</span>
              </div>
              <input
                type="range"
                min="15"
                max="90"
                step="15"
                value={retentionDays}
                onChange={(e) => setRetentionDays(Number(e.target.value))}
                className="modern-slider"
              />
            </div>
          </Reveal>

          {/* Live Estimate Output */}
          <Reveal delay={0.1} className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="border-b border-white/[0.08] pb-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-300 block">
                Recommended Blueprint
              </span>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                Inner Eye Custom Spec
              </h3>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {Camera ? <Camera className="w-5 h-5 text-sky-400" /> : null}
                  <span className="text-xs sm:text-sm text-slate-300">Recommended Cameras</span>
                </div>
                <span className="font-display text-lg sm:text-xl font-bold text-white">{camCount} Units</span>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {Server ? <Server className="w-5 h-5 text-cyan-400" /> : null}
                  <span className="text-xs sm:text-sm text-slate-300">4K NVR Capacity</span>
                </div>
                <span className="font-display text-lg sm:text-xl font-bold text-sky-300">{nvrChannels}-Channel</span>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {HardDrive ? <HardDrive className="w-5 h-5 text-emerald-400" /> : null}
                  <span className="text-xs sm:text-sm text-slate-300">Surveillance Storage</span>
                </div>
                <span className="font-display text-lg sm:text-xl font-bold text-emerald-300">{storageTb} TB HDD</span>
              </div>
            </div>

            <a
              href={calculatorWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/20 transition-all active:scale-[0.98]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Send Estimate via WhatsApp</span>
            </a>

            <p className="text-[11px] text-slate-400 text-center">
              Includes free Kottayam site survey, clean concealed wiring &amp; mobile app pairing.
            </p>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

// ==========================================
// 10. COMPARISON MATRIX (DESKTOP TABLE + MOBILE CARDS)
// ==========================================
const ComparisonMatrix = () => {
  const comparisonData = [
    {
      feature: 'Video Resolution',
      traditional: '720p / 1080p grainy footage',
      innerEye: '4K Ultra HD STARVIS™ 2 (3840 × 2160)'
    },
    {
      feature: 'Night Performance',
      traditional: 'Monochrome grainy infrared',
      innerEye: '24/7 Full-Color ColorVu (0.0005 Lux)'
    },
    {
      feature: 'False Alarm Control',
      traditional: 'Triggers on rain, wind & pets',
      innerEye: '98.9% AI Human & Vehicle Filter'
    },
    {
      feature: 'Mobile Playback',
      traditional: '5–10s buffering delay',
      innerEye: 'Instant low-latency live quad stream'
    },
    {
      feature: 'Local Support SLA',
      traditional: 'Days waiting for technicians',
      innerEye: '< 15 Min Priority Support in Kottayam'
    },
    {
      feature: 'Evidence Backup',
      traditional: 'Lost if DVR/NVR is stolen',
      innerEye: 'Encrypted Triple-Layer Cloud Sync'
    }
  ];

  return (
    <section id="comparison" className="py-20 sm:py-28 bg-[#05070B] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="Performance Benchmark"
          title="Standard CCTV vs."
          highlight="Inner Eye Infrastructure"
          description="Why homes, offices, and commercial enterprises across Kottayam upgrade to Inner Eye Systems."
        />

        {/* Desktop Table */}
        <Reveal className="hidden md:block glass-card rounded-3xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/[0.03] border-b border-white/[0.08] text-xs uppercase tracking-wider text-slate-400">
                <th className="py-5 px-6 font-semibold">Capability</th>
                <th className="py-5 px-6 font-semibold text-slate-500">Conventional CCTV</th>
                <th className="py-5 px-6 font-semibold text-sky-300 bg-sky-500/[0.06] border-l border-white/[0.08]">
                  Inner Eye Systems
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {comparisonData.map((row) => (
                <tr key={row.feature} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-semibold text-white">{row.feature}</td>
                  <td className="py-4 px-6 text-slate-400">
                    <span className="inline-flex items-center gap-2">
                      {X ? <X className="w-4 h-4 text-rose-400 shrink-0" /> : null}
                      <span>{row.traditional}</span>
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-100 font-medium bg-sky-500/[0.04] border-l border-white/[0.08]">
                    <span className="inline-flex items-center gap-2">
                      {CheckCircle2 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> : null}
                      <span>{row.innerEye}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile Stacked Cards (Zero horizontal scroll) */}
        <div className="md:hidden space-y-3">
          {comparisonData.map((row, idx) => (
            <Reveal key={row.feature} delay={idx * 0.04} className="glass-card rounded-2xl p-4 space-y-3">
              <div className="font-display font-bold text-white text-base">{row.feature}</div>
              <div className="grid grid-cols-1 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-2 text-slate-400">
                  {X ? <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" /> : null}
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500">Conventional</span>
                    <span>{row.traditional}</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-sky-500/[0.08] border border-sky-400/20 flex items-start gap-2 text-slate-100">
                  {CheckCircle2 ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : null}
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-sky-300 font-semibold">Inner Eye Systems</span>
                    <span className="font-medium">{row.innerEye}</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};

// ==========================================
// 11. FAQ ACCORDION SECTION
// ==========================================
const FaqSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'Where is Inner Eye Systems located and which regions do you cover?',
      a: 'Inner Eye Systems is headquartered in Kottayam, Kerala. Our engineers handle complete site surveys, installations, wiring, and maintenance across Kottayam, Changanassery, Pala, Thiruvalla, Ernakulam, and neighboring districts.'
    },
    {
      q: 'What products and services are included in your expertise?',
      a: 'We deliver 4K AI CCTV Surveillance Systems, Intercom Solutions, Biometric Attendance & Access Control Machines, Laptops & Desktops (Sales, Upgrades & Maintenance), Printers & Accessories, LED Display Boards, Video Door Phones, and Automated Remote Gate Systems.'
    },
    {
      q: 'How do I request a consultation or site survey?',
      a: 'Every consultation request connects directly to our team on WhatsApp (+91 95625 40860). Click any "Consult on WhatsApp" or "Enquire" button, enter your location and requirements, and your inquiry opens immediately in WhatsApp.'
    },
    {
      q: 'Can I monitor my cameras remotely while traveling abroad?',
      a: 'Yes. Every system is paired with encrypted iOS and Android apps so you can stream live 4K multi-camera feeds, receive AI person-detection push alerts, and review playback from anywhere in the world.'
    },
    {
      q: 'Can you upgrade old analog CCTV cameras without re-cabling?',
      a: 'Yes. Our hybrid NVR/XVR upgrades reuse existing healthy coaxial or Cat6 runs to bring your setup up to high-definition ColorVu and AI alert capabilities with minimal disruption.'
    },
    {
      q: 'Do you provide Annual Maintenance Contracts (AMC) for IT & Security?',
      a: 'Yes. Our AMC packages cover routine camera/lens servicing, NVR drive diagnostics, firmware updates, laptop/desktop repairs, printer upkeep, and priority rapid dispatch.'
    }
  ];

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#070A11] border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <SectionHeading
          eyebrow="FAQ"
          title="Everything You Need to"
          highlight="Know"
        />

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <Reveal key={faq.q} delay={idx * 0.04} className="glass-card rounded-2xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-display text-sm sm:text-base lg:text-lg font-semibold text-white">
                    {faq.q}
                  </span>
                  <span className={`shrink-0 w-8 h-8 rounded-full bg-white/[0.05] flex items-center justify-center text-sky-300 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    {ChevronDown ? <ChevronDown className="w-4 h-4" /> : null}
                  </span>
                </button>

                {AnimatePresence && (
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: APPLE_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-white/[0.06] text-slate-300 text-xs sm:text-sm leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};

// ==========================================
// 12. DIRECT WHATSAPP CONSULTATION SECTION
// ==========================================
const ContactSection = ({ onOpenDrawer }) => {
  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Inner Eye Systems, I would like to book a consultation / free site survey.'
  );

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#05070B] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Reveal className="glass-card rounded-3xl p-6 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-emerald-500/[0.08] rounded-full blur-[120px] pointer-events-none" />

          <div className="lg:col-span-7 space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-medium">
              <WhatsAppIcon className="w-4 h-4" />
              <span>Instant WhatsApp Consultation</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Ready to Upgrade Your{' '}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-sky-400 bg-clip-text text-transparent">
                Security &amp; IT?
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
              Connect directly with our Kottayam engineering team on WhatsApp for a free site survey, tailored product recommendations, and transparent pricing.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-emerald-500/[0.08] border border-emerald-500/25 hover:border-emerald-400/50 transition-all flex items-center gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-300 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] uppercase tracking-wider text-emerald-300 font-semibold block">
                    WhatsApp Consultation
                  </span>
                  <span className="font-display font-bold text-white text-sm sm:text-base">
                    {WHATSAPP_DISPLAY}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:border-sky-400/40 transition-all flex items-center gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-xl bg-sky-500/15 flex items-center justify-center text-sky-300 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors shrink-0">
                  {Mail ? <Mail className="w-5 h-5" /> : null}
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
                    Email Inquiry
                  </span>
                  <span className="font-semibold text-white text-xs sm:text-sm truncate block">
                    {CONTACT_EMAIL}
                  </span>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#05070B]/90 border border-white/[0.1] text-center space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/25 flex items-center justify-center text-sky-300 mx-auto">
                {MapPin ? <MapPin className="w-6 h-6" /> : null}
              </div>
              <div>
                <h4 className="font-display text-xl font-bold text-white">Kottayam Command Hub</h4>
                <p className="text-slate-400 text-xs sm:text-sm mt-1">
                  Serving Homes, Offices &amp; Industries Statewide in Kerala
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenDrawer('Free Onsite Survey & Consultation')}
                className="w-full py-4 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/20 transition-all flex items-center justify-center gap-2.5 active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Request Consultation via WhatsApp</span>
              </button>

              <a
                href={`tel:${OFFICE_PHONE_RAW}`}
                className="inline-flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
              >
                {Phone ? <Phone className="w-3.5 h-3.5 text-sky-400" /> : null}
                <span>Or call office desk: {OFFICE_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

        </Reveal>
      </div>
    </section>
  );
};

// ==========================================
// 13. WHATSAPP CONSULTATION REQUEST DRAWER
// ==========================================
const ContactDrawer = ({ isOpen, onClose, initialService = 'CCTV Surveillance Systems' }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [propertyType, setPropertyType] = useState('Home / Villa');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const message =
      `Hello Inner Eye Systems, I would like to request a consultation:\n\n` +
      `• Name: ${name.trim()}\n` +
      `• Phone: ${phone.trim()}\n` +
      `• Service / Product: ${service}\n` +
      `• Property Type: ${propertyType}\n` +
      `• Location: ${location.trim() || 'Kerala'}\n` +
      (notes.trim() ? `• Notes: ${notes.trim()}\n` : '') +
      `\nSent from Inner Eye Systems Website`;

    const url = buildWhatsAppUrl(message);
    setWhatsAppUrl(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  if (!AnimatePresence) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md z-50"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#070A11] border-l border-white/[0.1] p-6 sm:p-8 z-50 overflow-y-auto shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-display text-sm font-bold text-white block">
                      WhatsApp Consultation
                    </span>
                    <span className="text-[11px] text-slate-400">{WHATSAPP_DISPLAY}</span>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Close consultation drawer"
                  onClick={resetAndClose}
                  className="w-9 h-9 rounded-xl bg-white/[0.05] text-slate-300 hover:text-white flex items-center justify-center"
                >
                  {X ? <X className="w-5 h-5" /> : '✕'}
                </button>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                    <WhatsAppIcon className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Redirecting to WhatsApp
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Your consultation details for <span className="text-white font-medium">{service}</span> have been prepared for <span className="text-emerald-300 font-medium">{WHATSAPP_DISPLAY}</span>.
                    </p>
                  </div>

                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Open WhatsApp Chat Now</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-slate-400 hover:text-white underline pt-2"
                  >
                    Edit Consultation Details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1.5">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Nair"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1.5">
                      Product / Service Needed
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#0D1320] border border-white/[0.1] text-white focus:border-sky-400 focus:outline-none"
                    >
                      <option>General Security &amp; IT Consultation</option>
                      <option>Free Onsite Survey &amp; Consultation</option>
                      <option>CCTV Surveillance Systems</option>
                      <option>Intercom Solutions</option>
                      <option>Attendance &amp; Access Control</option>
                      <option>Laptops &amp; Desktops</option>
                      <option>Printers &amp; Accessories</option>
                      <option>LED Display Boards</option>
                      <option>Video Door Phones</option>
                      <option>Remote Gate Systems</option>
                      <option>Luxury Villas &amp; Residential Estates</option>
                      <option>Commercial Retail &amp; Showrooms</option>
                      <option>Corporate Offices &amp; IT Campuses</option>
                      <option>Factories, Warehouses &amp; Yards</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-slate-300 block mb-1.5">
                        Property Type
                      </label>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full px-3.5 py-3 rounded-xl bg-[#0D1320] border border-white/[0.1] text-white focus:border-sky-400 focus:outline-none"
                      >
                        <option>Home / Villa</option>
                        <option>Shop / Retail</option>
                        <option>Office / School</option>
                        <option>Factory / Warehouse</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-medium text-slate-300 block mb-1.5">
                        Location in Kerala
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="e.g. Kottayam"
                        className="w-full px-3.5 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1.5">
                      Requirements / Notes
                    </label>
                    <textarea
                      rows="3"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Number of cameras, gate type, laptop/printer needs..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2.5 active:scale-[0.98] transition-all"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>Send Consultation on WhatsApp</span>
                  </button>
                </form>
              )}
            </div>

            <div className="pt-6 border-t border-white/[0.08] mt-6 text-[11px] text-slate-500 text-center">
              Direct WhatsApp Line: {WHATSAPP_DISPLAY} • Inner Eye Systems, Kottayam
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// ==========================================
// 14. FLOATING WHATSAPP BAR (APPEARS AFTER HERO)
// ==========================================
const FloatingWhatsAppButton = ({ onOpenDrawer }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      // Only show AFTER scrolling past the Hero section so the Hero strictly stays button-free
      setVisible(window.scrollY > window.innerHeight * 1.4);
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  if (!AnimatePresence) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.25, ease: APPLE_EASE }}
          onClick={() => onOpenDrawer('General Security & IT Consultation')}
          aria-label="Open WhatsApp Consultation"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-2xl shadow-emerald-500/35 border border-emerald-300/40 active:scale-95 transition-colors"
        >
          <WhatsAppIcon className="w-5 h-5" />
          <span>WhatsApp Consult</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

// ==========================================
// 15. FOOTER
// ==========================================
const Footer = () => {
  return (
    <footer className="bg-[#04060A] border-t border-white/[0.06] py-14 sm:py-16 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-white font-display font-bold text-lg">
              <img
                src="./assets/logo.jpg"
                alt="Inner Eye Systems"
                className="w-9 h-9 rounded-xl object-cover border border-white/10"
              />
              <span>Inner Eye Systems</span>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Headquartered in Kottayam, Kerala. Delivering modern AI surveillance, automation, access control, LED signage, and IT solutions.
            </p>
          </div>

          <div>
            <span className="font-semibold text-white text-xs uppercase tracking-wider block mb-3.5">
              Products &amp; Services
            </span>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#products-services" className="hover:text-sky-300 transition-colors">CCTV &amp; Video Door Phones</a></li>
              <li><a href="#products-services" className="hover:text-sky-300 transition-colors">Intercom &amp; Access Control</a></li>
              <li><a href="#products-services" className="hover:text-sky-300 transition-colors">Laptops, Desktops &amp; Printers</a></li>
              <li><a href="#products-services" className="hover:text-sky-300 transition-colors">LED Boards &amp; Remote Gates</a></li>
            </ul>
          </div>

          <div>
            <span className="font-semibold text-white text-xs uppercase tracking-wider block mb-3.5">
              Quick Navigation
            </span>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="#optics" className="hover:text-sky-300 transition-colors">Hardware Optics</a></li>
              <li><a href="#command-hub" className="hover:text-sky-300 transition-colors">Live Command Hub</a></li>
              <li><a href="#calculator" className="hover:text-sky-300 transition-colors">System Calculator</a></li>
              <li><a href="#faq" className="hover:text-sky-300 transition-colors">Frequently Asked Questions</a></li>
            </ul>
          </div>

          <div>
            <span className="font-semibold text-white text-xs uppercase tracking-wider block mb-3.5">
              Kottayam Contact
            </span>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl('Hello Inner Eye Systems, I would like to discuss a security consultation.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </li>
              <li>Office: {OFFICE_PHONE_DISPLAY}</li>
              <li>Email: {CONTACT_EMAIL}</li>
              <li className="text-slate-500">Kottayam, Kerala, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Inner Eye Systems. All rights reserved.</span>
          <span>Smarter Vision • Stronger Protection</span>
        </div>

      </div>
    </footer>
  );
};

// ==========================================
// MAIN APP ENTRY POINT
// ==========================================
const App = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('CCTV Surveillance Systems');

  const openConsultDrawer = (serviceTitle = 'General Security & IT Consultation') => {
    setSelectedService(serviceTitle);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-100 flex flex-col font-sans">
      <ScrollProgressBar />
      <Navbar onOpenDrawer={openConsultDrawer} />
      <main className="flex-1">
        <HeroSection />
        <TrustMetricsStrip />
        <ProductsServices onConsultService={openConsultDrawer} />
        <HardwareAnatomy />
        <BentoGrid />
        <LiveCommandCenter />
        <IndustrySolutions onConsultService={openConsultDrawer} />
        <SecurityCalculator />
        <ComparisonMatrix />
        <FaqSection />
        <ContactSection onOpenDrawer={openConsultDrawer} />
      </main>
      <Footer />
      <FloatingWhatsAppButton onOpenDrawer={openConsultDrawer} />
      <ContactDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialService={selectedService}
      />
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
