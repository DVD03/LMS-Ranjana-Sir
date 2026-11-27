// Dynamic Theme & Typography Manager for LMS Portals

export const AVAILABLE_FONTS = [
  { id: 'Plus Jakarta Sans', name: 'Plus Jakarta Sans', category: 'Modern Clean' },
  { id: 'Poppins', name: 'Poppins', category: 'Geometric Sans' },
  { id: 'Inter', name: 'Inter', category: 'Neutral UI' },
  { id: 'Outfit', name: 'Outfit', category: 'Contemporary' },
  { id: 'Roboto', name: 'Roboto', category: 'Classic Standard' },
  { id: 'Montserrat', name: 'Montserrat', category: 'Header Focused' },
  { id: 'Open Sans', name: 'Open Sans', category: 'Friendly & Readable' },
  { id: 'Lexend', name: 'Lexend', category: 'High Legibility' },
  { id: 'Manrope', name: 'Manrope', category: 'Geometric Tech' },
  { id: 'Raleway', name: 'Raleway', category: 'Elegant & Crisp' },
  { id: 'Urbanist', name: 'Urbanist', category: 'Futuristic Sans' },
  { id: 'Nunito', name: 'Nunito', category: 'Rounded & Soft' }
];

export const THEME_PRESETS = [
  {
    id: 'ocean-blue',
    name: 'Ocean Blue (Default)',
    primaryColor: '#0B4F8A',
    primaryHoverColor: '#083B66',
    primarySoftColor: '#E8F1FB',
    pageBgColor: '#F4F6FA',
    cardBgColor: '#FFFFFF',
    textColor: '#0E1B2E',
    textMutedColor: '#5D6B82',
    headingColor: '#0A2540',
    darkPrimaryColor: '#38BDF8',
    darkPageBgColor: '#0A1220',
    darkCardBgColor: '#111C2E',
    darkTextColor: '#E8EEF8',
    darkHeadingColor: '#FFFFFF'
  },
  {
    id: 'emerald-green',
    name: 'Emerald Green',
    primaryColor: '#059669',
    primaryHoverColor: '#047857',
    primarySoftColor: '#ECFDF5',
    pageBgColor: '#F2FAF6',
    cardBgColor: '#FFFFFF',
    textColor: '#062B1E',
    textMutedColor: '#4E6B61',
    headingColor: '#044E36',
    darkPrimaryColor: '#34D399',
    darkPageBgColor: '#061D15',
    darkCardBgColor: '#0B291F',
    darkTextColor: '#ECFDF5',
    darkHeadingColor: '#FFFFFF'
  },
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    primaryColor: '#7C3AED',
    primaryHoverColor: '#6D28D9',
    primarySoftColor: '#F5F3FF',
    pageBgColor: '#F8F6FF',
    cardBgColor: '#FFFFFF',
    textColor: '#1E1035',
    textMutedColor: '#625875',
    headingColor: '#3B1778',
    darkPrimaryColor: '#A78BFA',
    darkPageBgColor: '#120B24',
    darkCardBgColor: '#1C1236',
    darkTextColor: '#F5F3FF',
    darkHeadingColor: '#FFFFFF'
  },
  {
    id: 'crimson-scarlet',
    name: 'Crimson Scarlet',
    primaryColor: '#DC2626',
    primaryHoverColor: '#B91C1C',
    primarySoftColor: '#FEF2F2',
    pageBgColor: '#FFF5F5',
    cardBgColor: '#FFFFFF',
    textColor: '#2E0E0E',
    textMutedColor: '#755454',
    headingColor: '#5E1010',
    darkPrimaryColor: '#F87171',
    darkPageBgColor: '#1F0B0B',
    darkCardBgColor: '#2B1212',
    darkTextColor: '#FEE2E2',
    darkHeadingColor: '#FFFFFF'
  },
  {
    id: 'modern-indigo',
    name: 'Modern Indigo',
    primaryColor: '#4F46E5',
    primaryHoverColor: '#4338CA',
    primarySoftColor: '#EEF2FF',
    pageBgColor: '#F3F4FE',
    cardBgColor: '#FFFFFF',
    textColor: '#141433',
    textMutedColor: '#5B5C7D',
    headingColor: '#252166',
    darkPrimaryColor: '#818CF8',
    darkPageBgColor: '#0B0D1F',
    darkCardBgColor: '#141733',
    darkTextColor: '#EEF2FF',
    darkHeadingColor: '#FFFFFF'
  },
  {
    id: 'teal-cyan',
    name: 'Teal Cyan',
    primaryColor: '#0D9488',
    primaryHoverColor: '#0F766E',
    primarySoftColor: '#F0FDFA',
    pageBgColor: '#F1F9F8',
    cardBgColor: '#FFFFFF',
    textColor: '#082825',
    textMutedColor: '#496B68',
    headingColor: '#0A4A43',
    darkPrimaryColor: '#2DD4BF',
    darkPageBgColor: '#041816',
    darkCardBgColor: '#0A2724',
    darkTextColor: '#F0FDFA',
    darkHeadingColor: '#FFFFFF'
  },
  {
    id: 'amber-gold',
    name: 'Amber Gold',
    primaryColor: '#D97706',
    primaryHoverColor: '#B45309',
    primarySoftColor: '#FFFBEB',
    pageBgColor: '#FAF7F0',
    cardBgColor: '#FFFFFF',
    textColor: '#2B1A04',
    textMutedColor: '#6B5A42',
    headingColor: '#543004',
    darkPrimaryColor: '#FBBF24',
    darkPageBgColor: '#1C1304',
    darkCardBgColor: '#281E0B',
    darkTextColor: '#FEF3C7',
    darkHeadingColor: '#FFFFFF'
  },
  {
    id: 'midnight-slate',
    name: 'Midnight Slate',
    primaryColor: '#334155',
    primaryHoverColor: '#1E293B',
    primarySoftColor: '#F1F5F9',
    pageBgColor: '#F8FAFC',
    cardBgColor: '#FFFFFF',
    textColor: '#0F172A',
    textMutedColor: '#475569',
    headingColor: '#0F172A',
    darkPrimaryColor: '#94A3B8',
    darkPageBgColor: '#080C14',
    darkCardBgColor: '#0F172A',
    darkTextColor: '#F8FAFC',
    darkHeadingColor: '#FFFFFF'
  }
];

export const DEFAULT_THEME_CONFIG = {
  fontFamily: 'Plus Jakarta Sans',
  fontSize: '16px',
  themePreset: 'ocean-blue',
  // Colors (Light Mode)
  primaryColor: '#0B4F8A',
  primaryHoverColor: '#083B66',
  primarySoftColor: '#E8F1FB',
  pageBgColor: '#F4F6FA',
  cardBgColor: '#FFFFFF',
  textColor: '#0E1B2E',
  textMutedColor: '#5D6B82',
  headingColor: '#0A2540',
  // Colors (Dark Mode)
  darkPrimaryColor: '#38BDF8',
  darkPageBgColor: '#0A1220',
  darkCardBgColor: '#111C2E',
  darkTextColor: '#E8EEF8',
  darkHeadingColor: '#FFFFFF'
};

const fontWeightsMap = {
  'Plus Jakarta Sans': '400;500;600;700;800',
  'Poppins': '400;500;600;700',
  'Inter': '400;500;600;700',
  'Outfit': '400;500;600;700',
  'Roboto': '400;500;700',
  'Montserrat': '400;500;600;700',
  'Open Sans': '400;500;600;700',
  'Lexend': '400;500;600;700',
  'Manrope': '400;500;600;700',
  'Raleway': '400;500;600;700',
  'Urbanist': '400;500;600;700',
  'Nunito': '400;500;600;700'
};

export const loadGoogleFont = (fontFamily) => {
  if (!fontFamily || typeof document === 'undefined') return;

  const weights = fontWeightsMap[fontFamily] || '400;500;600;700';
  const formattedFont = fontFamily.replace(/ /g, '+');
  const href = `https://fonts.googleapis.com/css2?family=${formattedFont}:wght@${weights}&display=swap`;

  let linkEl = document.getElementById(`dynamic-font-${formattedFont}`);
  if (!linkEl) {
    linkEl = document.createElement('link');
    linkEl.id = `dynamic-font-${formattedFont}`;
    linkEl.rel = 'stylesheet';
    linkEl.href = href;
    document.head.appendChild(linkEl);
  }
};

export const getStoredThemeConfig = () => {
  try {
    const raw = localStorage.getItem('lms_theme_config');
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_THEME_CONFIG, ...parsed };
    }
  } catch (e) {
    console.error('Failed to parse stored theme config', e);
  }
  return { ...DEFAULT_THEME_CONFIG };
};

export const applyThemeConfig = (config) => {
  if (typeof document === 'undefined') return;

  const safeConfig = { ...DEFAULT_THEME_CONFIG, ...(config || {}) };
  const {
    fontFamily,
    fontSize,
    primaryColor,
    primaryHoverColor,
    primarySoftColor,
    pageBgColor,
    cardBgColor,
    textColor,
    textMutedColor,
    headingColor,
    darkPrimaryColor,
    darkPageBgColor,
    darkCardBgColor,
    darkTextColor,
    darkHeadingColor
  } = safeConfig;

  // 1. Ensure Google Font is loaded
  if (fontFamily) {
    loadGoogleFont(fontFamily);
  }

  // 2. Set CSS root variables
  const root = document.documentElement;
  root.style.setProperty('--app-font', `'${fontFamily}', system-ui, -apple-system, sans-serif`);
  if (primaryColor) {
    root.style.setProperty('--primary', primaryColor);
    root.style.setProperty('--brand-navy', primaryColor);
    root.style.setProperty('--brand-focus', primaryColor);
  }
  if (primaryHoverColor) {
    root.style.setProperty('--primary-hover', primaryHoverColor);
    root.style.setProperty('--brand-navy-hover', primaryHoverColor);
  }
  if (primarySoftColor) root.style.setProperty('--primary-soft', primarySoftColor);
  if (pageBgColor) root.style.setProperty('--bg-page', pageBgColor);
  if (cardBgColor) root.style.setProperty('--bg-surface', cardBgColor);
  if (textColor) root.style.setProperty('--text-main', textColor);
  if (textMutedColor) root.style.setProperty('--text-muted', textMutedColor);

  // 3. Inject / update dynamic style block
  let styleEl = document.getElementById('lms-dynamic-theme-style');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'lms-dynamic-theme-style';
  }
  document.head.appendChild(styleEl);

  const css = `
    /* LMS Dynamic Typography & Theme Injected */
    :root {
      --app-font: '${fontFamily}', system-ui, -apple-system, sans-serif !important;
      --primary: ${primaryColor} !important;
      --primary-hover: ${primaryHoverColor} !important;
      --primary-soft: ${primarySoftColor} !important;
      --primary-navy: ${primaryColor} !important;
      --primary-navy-hover: ${primaryHoverColor} !important;
      --bg-page: ${pageBgColor} !important;
      --bg-surface: ${cardBgColor} !important;
      --text-main: ${textColor} !important;
      --text-muted: ${textMutedColor} !important;
      --heading-color: ${headingColor} !important;
      --att-primary: ${primaryColor} !important;
      --att-primary-hover: ${primaryHoverColor} !important;
      --att-accent: ${primaryColor} !important;
      --att-soft-tint: ${primarySoftColor} !important;
      --att-soft-border: ${primarySoftColor} !important;
      --leave-primary: ${primaryColor} !important;
      --leave-primary-hover: ${primaryHoverColor} !important;
      --leave-accent: ${primaryColor} !important;
      --leave-soft-tint: ${primarySoftColor} !important;
      --leave-soft-border: ${primarySoftColor} !important;
      --exam-primary: ${primaryColor} !important;
      --exam-primary-hover: ${primaryHoverColor} !important;
      --exam-accent: ${primaryColor} !important;
      --exam-soft-tint: ${primarySoftColor} !important;
      --exam-soft-tint-border: ${primarySoftColor} !important;
      --brand-navy: ${primaryColor} !important;
      --brand-navy-hover: ${primaryHoverColor} !important;
      --brand-focus: ${primaryColor} !important;
      --brand-banner-chip-bg: rgba(255, 255, 255, 0.22) !important;
      --brand-banner-chip-text: #ffffff !important;
      --brand-banner-label: rgba(255, 255, 255, 0.88) !important;
      --brand-sidebar-inactive: rgba(255, 255, 255, 0.7) !important;
    }

    *, *::before, *::after,
    html, body, button, input, select, textarea, optgroup, option,
    h1, h2, h3, h4, h5, h6, p, span, a, label, li, table, td, th {
      font-family: '${fontFamily}', system-ui, -apple-system, sans-serif !important;
    }

    /* =========================================================
       AUTH BRAND PANEL & AUTH CONTROLS DYNAMIC THEME
       ========================================================= */
    .auth-brand-panel {
      background: linear-gradient(145deg, ${primaryColor} 0%, ${primaryHoverColor} 100%) !important;
      background-color: ${primaryColor} !important;
      box-sizing: border-box;
    }
    .auth-brand-panel * {
      box-sizing: border-box;
    }
    .auth-brand-content {
      background: transparent !important;
      background-color: transparent !important;
    }
    .auth-brand-headline {
      color: #ffffff !important;
    }
    .auth-brand-title {
      color: #ffffff !important;
    }
    .auth-brand-supporting {
      color: rgba(255, 255, 255, 0.88) !important;
    }
    .auth-brand-footer {
      color: rgba(255, 255, 255, 0.7) !important;
    }
    .auth-brand-badge {
      background: rgba(255, 255, 255, 0.22) !important;
      color: #ffffff !important;
      backdrop-filter: blur(4px);
    }
    .auth-brand-svg-decor path {
      stroke: #ffffff !important;
    }

    /* Auth Tab Buttons & Switch Links */
    .auth-tab-btn.active {
      background: ${primaryColor} !important;
      background-color: ${primaryColor} !important;
      color: #ffffff !important;
      box-shadow: 0 4px 12px ${primaryColor}40 !important;
    }
    .auth-switch-link {
      color: ${primaryColor} !important;
    }
    .auth-switch-link:hover {
      color: ${primaryHoverColor} !important;
    }
    .auth-forgot-link {
      color: ${primaryColor} !important;
    }
    .auth-mobile-title {
      color: ${primaryColor} !important;
    }
    .auth-input:focus {
      border-color: ${primaryColor} !important;
      box-shadow: 0 0 0 3px ${primaryColor}25 !important;
    }

    /* =========================================================
       LANDING PAGE: DARK SECTIONS HIGH-CONTRAST TEXT PROTECTION
       (PREVENTS TEXT FROM BEING HIDDEN ON DARK BACKGROUNDS)
       ========================================================= */
    .landing-page #home h1,
    .landing-page #home h2,
    #home h1,
    #home h2 {
      color: #FFFFFF !important;
    }
    .landing-page #home p,
    #home p {
      color: #E2E8F0 !important;
    }

    /* Hero Banner Dynamic Theme Overlay & Elements */
    .hero-banner-overlay,
    .landing-page #home .hero-banner-overlay,
    #home .hero-banner-overlay {
      background: linear-gradient(135deg, rgba(12, 23, 42, 0.82) 0%, ${primaryHoverColor || primaryColor}88 100%) !important;
    }

    .hero-badge,
    .landing-page #home .hero-badge,
    #home .hero-badge {
      background-color: ${primaryColor}33 !important;
      border-color: ${primaryColor}80 !important;
      color: #FFFFFF !important;
    }

    /* Top Utility Bar & Stats Strip Dynamic Backgrounds */
    .landing-page .landing-top-bar,
    .landing-page section.landing-top-bar {
      background: ${primaryHoverColor || primaryColor} !important;
      background-color: ${primaryHoverColor || primaryColor} !important;
      color: #FFFFFF !important;
    }

    .landing-page .landing-stats-banner,
    .landing-page section.landing-stats-banner {
      background: ${primaryColor} !important;
      background-color: ${primaryColor} !important;
      color: #FFFFFF !important;
    }

    .landing-page .landing-stats-banner p,
    .landing-page .landing-stats-banner span {
      color: #FFFFFF !important;
    }

    /* Results Banner */
    .landing-page section#results {
      background: ${primaryColor} !important;
      background-color: ${primaryColor} !important;
      color: #FFFFFF !important;
    }
    .landing-page section#results h2,
    .landing-page section#results p,
    .landing-page section#results span {
      color: #FFFFFF !important;
    }

    /* Footer & Contact Section — Dynamic Theme Background & High Contrast */
    .landing-page footer#contact,
    .landing-page .landing-footer-banner {
      background: ${primaryHoverColor || primaryColor} !important;
      background-color: ${primaryHoverColor || primaryColor} !important;
      color: #FFFFFF !important;
    }
    .landing-page footer#contact h4,
    .landing-page footer#contact .font-extrabold {
      color: #FFFFFF !important;
    }
    .landing-page footer#contact p,
    .landing-page footer#contact li,
    .landing-page footer#contact span {
      color: rgba(255, 255, 255, 0.9) !important;
    }
    .landing-page footer#contact a {
      color: rgba(255, 255, 255, 0.9) !important;
    }
    .landing-page footer#contact a:hover {
      color: #FFFFFF !important;
    }
    .landing-page footer#contact svg {
      color: #FFFFFF !important;
    }

    /* =========================================================
       LANDING PAGE: DYNAMIC THEME ACCENTS & CONTROLS
       ========================================================= */
    .landing-page .landing-section-tag,
    .landing-page [class*="text-[#0B4F8A]"],
    .landing-page nav a:hover {
      color: ${primaryColor} !important;
    }

    .landing-page .landing-section-divider,
    .landing-page div[class*="bg-[#0B4F8A]"],
    .landing-page span[class*="bg-[#0B4F8A]"],
    .landing-page button[class*="bg-[#0B4F8A]"] {
      background-color: ${primaryColor} !important;
    }

    .landing-page .landing-feature-icon-box,
    .landing-page .landing-faculty-badge,
    .landing-page .landing-testimonial-avatar,
    .landing-page [class*="bg-[#E8F1FB]"] {
      background-color: ${primarySoftColor || '#E8F1FB'} !important;
      color: ${primaryColor} !important;
    }

    .landing-page .landing-news-badge,
    .landing-page .landing-subject-badge {
      background-color: ${primaryColor} !important;
      color: #FFFFFF !important;
    }

    /* Landing Page Feature Cards & Content Contrast Protection */
    .landing-page h1:not(#home *):not(section#results *):not(.landing-stats-banner *):not(footer#contact *),
    .landing-page h2:not(#home *):not(section#results *):not(.landing-stats-banner *):not(footer#contact *),
    .landing-page h3:not(#home *):not(section#results *):not(.landing-stats-banner *):not(footer#contact *),
    .landing-page h4:not(#home *):not(section#results *):not(.landing-stats-banner *):not(footer#contact *),
    .landing-page h5:not(#home *):not(section#results *):not(.landing-stats-banner *):not(footer#contact *),
    .landing-page h6:not(#home *):not(section#results *):not(.landing-stats-banner *):not(footer#contact *),
    .landing-page [class*="bg-[#F4F6FA]"] h4,
    .landing-page [class*="bg-[#F4F6FA]"] h5,
    .landing-page [class*="bg-white"] h3,
    .landing-page [class*="bg-white"] h4 {
      color: #0E1B2E !important;
    }

    .landing-page [class*="bg-[#F4F6FA]"] p,
    .landing-page [class*="bg-white"] p,
    .landing-page #about p,
    .landing-page #subjects p,
    .landing-page #faculty p,
    .landing-page #news p,
    .landing-page #gallery p,
    .landing-page #testimonials p {
      color: #5D6B82 !important;
    }

    /* Public Website Pages (About, Subjects, Teachers, Results, Contact, Gallery, News) High-Contrast Protection */
    html.dark .min-h-screen.flex-col > main h2,
    html.dark .min-h-screen.flex-col > main section > div > h2,
    html.dark .min-h-screen.flex-col > main section div > h2 {
      color: #FFFFFF !important;
    }

    html.dark .min-h-screen.flex-col > main .space-y-4 p,
    html.dark .min-h-screen.flex-col > main .space-y-5 p {
      color: #CBD5E1 !important;
    }

    /* =========================================================
       LIGHT MODE THEME OVERRIDES (STUDENT PORTAL & ADMIN)
       ========================================================= */
    html:not(.dark) body:not(.auth-wrapper),
    html:not(.dark) .student-layout,
    html:not(.dark) .student-portal,
    html:not(.dark) .student-content,
    html:not(.dark) .student-dashboard-page,
    html:not(.dark) .classes-page,
    html:not(.dark) .courses-page,
    html:not(.dark) .ep-page,
    html:not(.dark) .ep-main,
    html:not(.dark) .ep-content,
    html:not(.dark) .admin-dashboard,
    html:not(.dark) .admin-content,
    html:not(.dark) .admin-dashboard-container {
      background-color: ${pageBgColor} !important;
      color: ${textColor} !important;
    }

    /* Cards in student/admin portal (excluding landing page & auth) */
    html:not(.dark) .student-layout [class*="-card"]:not(button):not(a):not(input):not(span):not(svg):not([class*="-btn"]):not([class*="btn-"]):not([class*="badge"]):not([class*="pill"]):not([class*="tag"]):not([class*="dot"]):not(.physical-id-card-preview):not(.physical-id-card-preview *):not([class*="id-card"]):not([class*="id-card"] *),
    html:not(.dark) .admin-content [class*="-card"]:not(button):not(a):not(input):not(span):not(svg):not([class*="-btn"]):not([class*="btn-"]):not([class*="badge"]):not([class*="pill"]):not([class*="tag"]):not([class*="dot"]):not(.physical-id-card-preview):not(.physical-id-card-preview *):not([class*="id-card"]):not([class*="id-card"] *),
    html:not(.dark) .metric-card,
    html:not(.dark) .dashboard-card,
    html:not(.dark) .profile-card,
    html:not(.dark) .table-card,
    html:not(.dark) .table-responsive-wrapper,
    html:not(.dark) .ep-card,
    html:not(.dark) .ep-form-container,
    html:not(.dark) .ep-filters,
    html:not(.dark) .ep-q-card {
      background-color: ${cardBgColor} !important;
    }

    /* Student Portal Calendar Badges & Accents */
    .class-date-badge-month,
    div[class*="bg-[#0B4F8A]"]:not(.physical-id-card-preview *):not([class*="id-card"] *) {
      background-color: ${primaryColor} !important;
    }
    .class-date-badge-day,
    span[class*="text-[#0B4F8A]"]:not(.physical-id-card-preview *):not([class*="id-card"] *),
    h3[class*="text-[#0B4F8A]"]:not(.physical-id-card-preview *):not([class*="id-card"] *) {
      color: ${primaryColor} !important;
    }

    .stat-card-icon-bubble,
    div.stat-card-icon-bubble {
      background-color: ${primarySoftColor} !important;
      color: ${primaryColor} !important;
    }

    .analytics-hero-banner {
      background: linear-gradient(135deg, ${primaryColor} 0%, ${primaryHoverColor || primaryColor} 100%) !important;
      background-color: ${primaryColor} !important;
      border: 1px solid rgba(255, 255, 255, 0.25) !important;
      box-shadow: 0 10px 30px ${primaryColor}40 !important;
      color: #ffffff !important;
    }

    .analytics-standing-badge {
      background: rgba(255, 255, 255, 0.22) !important;
      border: 1px solid rgba(255, 255, 255, 0.35) !important;
      color: #ffffff !important;
      backdrop-filter: blur(8px);
    }
    .analytics-standing-badge * {
      color: #ffffff !important;
    }

    .analytics-hero-title,
    .analytics-hero-title *,
    .analytics-student-name,
    .analytics-hero-desc,
    .analytics-hero-banner p {
      color: #ffffff !important;
      text-shadow: none !important;
    }

    .analytics-back-btn {
      background: rgba(255, 255, 255, 0.2) !important;
      border: 1px solid rgba(255, 255, 255, 0.35) !important;
      color: #ffffff !important;
      backdrop-filter: blur(8px);
    }

    .analytics-back-btn:hover {
      background-color: #ffffff !important;
      border-color: #ffffff !important;
      color: ${primaryColor} !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15) !important;
    }

    .analytics-download-btn {
      background: #ffffff !important;
      color: ${primaryColor} !important;
      border: 1.5px solid rgba(255, 255, 255, 0.95) !important;
      font-weight: 700 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15) !important;
    }
    .analytics-download-btn svg {
      color: ${primaryColor} !important;
    }
    .analytics-download-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.92) !important;
      transform: translateY(-1px);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22) !important;
    }

    /* Headings in student portal & admin portal */
    html:not(.dark) .student-layout h1:not(.student-portal-id-card *):not(.id-card-mockup *):not([class*="id-card-mockup"] *):not(.bg-brand-navy *):not([class*="bg-brand-navy"] *),
    html:not(.dark) .student-layout h2:not(.analytics-hero-title):not(.student-portal-id-card *):not(.id-card-mockup *):not([class*="id-card-mockup"] *):not(.bg-brand-navy *):not([class*="bg-brand-navy"] *):not(.exam-banner-title),
    html:not(.dark) .student-layout h3:not(.student-portal-id-card *):not(.id-card-mockup *):not([class*="id-card-mockup"] *):not(.bg-brand-navy *):not([class*="bg-brand-navy"] *),
    html:not(.dark) .student-layout h4:not(.student-portal-id-card *):not(.id-card-mockup *):not([class*="id-card-mockup"] *):not(.bg-brand-navy *):not([class*="bg-brand-navy"] *),
    html:not(.dark) .student-layout h5:not(.student-portal-id-card *):not(.id-card-mockup *):not([class*="id-card-mockup"] *):not(.bg-brand-navy *):not([class*="bg-brand-navy"] *),
    html:not(.dark) .student-layout h6:not(.student-portal-id-card *):not(.id-card-mockup *):not([class*="id-card-mockup"] *):not(.bg-brand-navy *):not([class*="bg-brand-navy"] *),
    html:not(.dark) .admin-content h1:not(.id-card-mockup *),
    html:not(.dark) .admin-content h2:not(.id-card-mockup *),
    html:not(.dark) .admin-content h3:not(.id-card-mockup *),
    html:not(.dark) .admin-header-row h1 {
      color: ${headingColor} !important;
    }

    /* Table text in student/admin portal */
    html:not(.dark) .student-layout td,
    html:not(.dark) .admin-content td,
    html:not(.dark) .table-responsive-wrapper td {
      color: ${textColor} !important;
    }

    /* Muted text */
    html:not(.dark) .student-layout [class*="-subtitle"],
    html:not(.dark) .student-layout [class*="-desc"]:not(.analytics-hero-desc),
    html:not(.dark) .student-layout [class*="-hint"],
    html:not(.dark) .student-layout [class*="-muted"] {
      color: ${textMutedColor} !important;
    }

    /* =========================================================
       STUDENT PORTAL ID CARD PRESERVATION (PRESERVE DARK NAVY PASS)
       ========================================================= */
    .student-portal-id-card,
    .id-card-mockup {
      background: linear-gradient(135deg, #0B192C 0%, #092648 50%, #0B192C 100%) !important;
      color: #FFFFFF !important;
    }
    .student-portal-id-card h1,
    .student-portal-id-card h2,
    .student-portal-id-card h3,
    .student-portal-id-card h4,
    .student-portal-id-card h5,
    .student-portal-id-card h6,
    .id-card-mockup h1,
    .id-card-mockup h2,
    .id-card-mockup h3,
    .id-card-mockup h4,
    .id-card-mockup h5,
    .id-card-mockup h6,
    .id-card-student-name,
    h3.id-card-student-name,
    .id-card-inst-title,
    h4.id-card-inst-title {
      color: #FFFFFF !important;
    }
    .student-portal-id-card .id-card-inst-sub,
    .id-card-mockup .id-card-inst-sub {
      color: #BAE6FD !important;
    }

    /* Banners with dark navy backgrounds (Exam cards, test banners) */
    .bg-brand-navy h1,
    .bg-brand-navy h2,
    .bg-brand-navy h3,
    .bg-brand-navy h4,
    .bg-brand-navy h5,
    .bg-brand-navy h6,
    .exam-banner-title {
      color: #FFFFFF !important;
    }

    /* =========================================================
       ALL BUTTONS & ACTION CONTROLS (STUDENT & ADMIN PORTALS)
       ========================================================= */
    /* Primary Action, Add, Create, Clock-in, and Submit Buttons */
    button.submit-btn,
    button[type="submit"]:not(.clear-btn):not(.cancel-btn):not([class*="delete"]):not([class*="cancel"]):not([class*="reset"]):not([class*="close"]),
    button.btn-primary,
    button.btn-save,
    button.btn-add,
    button.btn-action-primary,
    button.btn-clock-in-gradient,
    button.btn-request-leave-primary,
    button.add-student-btn-gradient,
    button.apply-id-card-btn-gradient,
    button.add-subject-btn-gradient,
    button.add-employee-btn-gradient,
    button.add-class-btn-gradient,
    button.add-exam-btn-gradient,
    button.add-paper-btn-gradient,
    button.add-expense-btn-gradient,
    button.add-income-btn-gradient,
    button.add-extra-income-btn,
    button.add-activity-btn-gradient,
    button.btn-add-monthly-salary,
    button.btn-add-commission-gradient,
    button.btn-add-income-gradient,
    button.btn-action-pay-green,
    button.btn-filter-solid-green,
    button.mark-attendance-btn,
    .mark-attendance-btn,
    button.refresh-btn-gradient,
    .refresh-btn-gradient,
    button.pay-generate-btn,
    button.action-sky-btn,
    button.confirm-cod-btn,
    button.hero-cta-btn,
    button.login-btn,
    button.auth-submit-btn,
    button.btn-enroll,
    button.btn-register,
    button.attempt-class-btn-page,
    button.print-card-action-btn,
    button.btn-checkout,
    button.view-course-btn,
    button.enroll-btn,
    button.continue-btn,
    button.btn-filter,
    button[class*="btn-primary"],
    button[class*="btn-add"],
    button[class*="btn-save"],
    button[class*="btn-create"],
    button[class*="btn-submit"],
    button[class*="profile-save-btn"],
    button[class*="btn-generate"],
    button[class*="-btn-gradient"],
    button[class*="btn-gradient"],
    button[class*="add-"][class*="-btn"],
    button[class*="apply-"][class*="-btn"],
    button[class*="clock-in"],
    button[class*="request-leave"],
    .btn-clock-in-gradient,
    .btn-request-leave-primary,
    .add-student-btn-gradient,
    .apply-id-card-btn-gradient,
    .add-subject-btn-gradient,
    .add-employee-btn-gradient,
    .add-class-btn-gradient,
    .add-exam-btn-gradient,
    .add-paper-btn-gradient,
    .add-expense-btn-gradient,
    .add-income-btn-gradient,
    .add-activity-btn-gradient,
    .add-extra-income-btn,
    .print-card-action-btn,
    .btn-primary,
    .btn-save,
    .btn-add,
    .btn-submit,
    .submit-btn,
    .btn-action-primary,
    .btn-enroll,
    .btn-register,
    .hero-cta-btn,
    .attempt-class-btn-page,
    button.ep-create-btn,
    .ep-create-btn,
    button.ep-submit-btn,
    .ep-submit-btn,
    button.ep-add-q-btn,
    .ep-add-q-btn,
    .bg-brand-navy,
    [class*="bg-brand-navy"]:not(.physical-id-card-preview):not(.physical-id-card-preview *),
    [class*="btn-add-"],
    .btn-add-income-gradient,
    .pay-generate-btn,
    .action-sky-btn,
    .confirm-cod-btn,
    .month-chip-btn.selected,
    .breakdown-chip-btn.active,
    .marks-tab-btn.active,
    .add-marks-btn,
    .btn-view-paper-gradient,
    .btn-reset-search-pill,
    button[class*="bg-[#0B4F8A]"]:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *),
    a[class*="bg-[#0B4F8A]"]:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *),
    button[class*="bg-sky-600"]:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *):not([class*="id-card"] *),
    a[class*="bg-sky-600"]:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *):not([class*="id-card"] *),
    .hero-cta-btn,
    button.hero-cta-btn,
    .landing-upload-btn,
    button.landing-upload-btn {
      background: linear-gradient(135deg, ${primaryColor} 0%, ${primaryHoverColor} 100%) !important;
      background-color: ${primaryColor} !important;
      border: 1.5px solid ${primaryColor} !important;
      color: #FFFFFF !important;
      box-shadow: 0 4px 14px ${primaryColor}38 !important;
    }

    button.submit-btn:hover:not(:disabled),
    button[type="submit"]:not(.clear-btn):not(.cancel-btn):not([class*="delete"]):not([class*="cancel"]):not([class*="reset"]):not([class*="close"]):hover:not(:disabled),
    button.btn-primary:hover:not(:disabled),
    button.btn-save:hover:not(:disabled),
    button.btn-add:hover:not(:disabled),
    button.btn-action-primary:hover:not(:disabled),
    button.btn-clock-in-gradient:hover:not(:disabled),
    button.btn-request-leave-primary:hover:not(:disabled),
    button.add-student-btn-gradient:hover:not(:disabled),
    button.apply-id-card-btn-gradient:hover:not(:disabled),
    button.add-subject-btn-gradient:hover:not(:disabled),
    button.add-employee-btn-gradient:hover:not(:disabled),
    button.add-class-btn-gradient:hover:not(:disabled),
    button.add-exam-btn-gradient:hover:not(:disabled),
    button.add-paper-btn-gradient:hover:not(:disabled),
    button.add-expense-btn-gradient:hover:not(:disabled),
    button.add-income-btn-gradient:hover:not(:disabled),
    button.add-extra-income-btn:hover:not(:disabled),
    button.add-activity-btn-gradient:hover:not(:disabled),
    button.btn-add-monthly-salary:hover:not(:disabled),
    button.btn-add-commission-gradient:hover:not(:disabled),
    button.btn-add-income-gradient:hover:not(:disabled),
    button.btn-action-pay-green:hover:not(:disabled),
    button.btn-filter-solid-green:hover:not(:disabled),
    button.pay-generate-btn:hover:not(:disabled),
    button.action-sky-btn:hover:not(:disabled),
    button.confirm-cod-btn:hover:not(:disabled),
    button.hero-cta-btn:hover:not(:disabled),
    button.login-btn:hover:not(:disabled),
    button.auth-submit-btn:hover:not(:disabled),
    button.btn-enroll:hover:not(:disabled),
    button.btn-register:hover:not(:disabled),
    button.attempt-class-btn-page:hover:not(:disabled),
    button.print-card-action-btn:hover:not(:disabled),
    button.ep-create-btn:hover:not(:disabled),
    .ep-create-btn:hover,
    button.ep-submit-btn:hover:not(:disabled),
    .ep-submit-btn:hover,
    button.ep-add-q-btn:hover:not(:disabled),
    .ep-add-q-btn:hover,
    button.btn-checkout:hover:not(:disabled),
    button.view-course-btn:hover:not(:disabled),
    button.enroll-btn:hover:not(:disabled),
    button.continue-btn:hover:not(:disabled),
    button.btn-filter:hover:not(:disabled),
    button[class*="btn-primary"]:hover:not(:disabled),
    button[class*="btn-add"]:hover:not(:disabled),
    button[class*="btn-save"]:hover:not(:disabled),
    button[class*="btn-create"]:hover:not(:disabled),
    button[class*="btn-submit"]:hover:not(:disabled),
    button[class*="profile-save-btn"]:hover:not(:disabled),
    button[class*="btn-generate"]:hover:not(:disabled),
    button[class*="-btn-gradient"]:hover:not(:disabled),
    button[class*="btn-gradient"]:hover:not(:disabled),
    button[class*="add-"][class*="-btn"]:hover:not(:disabled),
    button[class*="apply-"][class*="-btn"]:hover:not(:disabled),
    button[class*="clock-in"]:hover:not(:disabled),
    button[class*="request-leave"]:hover:not(:disabled),
    .btn-clock-in-gradient:hover:not(:disabled),
    .btn-request-leave-primary:hover:not(:disabled),
    .add-student-btn-gradient:hover:not(:disabled),
    .apply-id-card-btn-gradient:hover:not(:disabled),
    .add-subject-btn-gradient:hover:not(:disabled),
    .add-employee-btn-gradient:hover:not(:disabled),
    .add-class-btn-gradient:hover:not(:disabled),
    .add-exam-btn-gradient:hover:not(:disabled),
    .add-paper-btn-gradient:hover:not(:disabled),
    .add-expense-btn-gradient:hover:not(:disabled),
    .add-income-btn-gradient:hover:not(:disabled),
    .add-activity-btn-gradient:hover:not(:disabled),
    .add-extra-income-btn:hover:not(:disabled),
    .print-card-action-btn:hover,
    .btn-primary:hover,
    .btn-save:hover,
    .btn-add:hover,
    .btn-submit:hover,
    .submit-btn:hover,
    .btn-enroll:hover,
    .btn-register:hover,
    .hero-cta-btn:hover,
    .attempt-class-btn-page:hover,
    .bg-brand-navy:hover,
    [class*="bg-brand-navy"]:hover,
    [class*="hover:bg-brand-navyHover"]:hover,
    [class*="btn-add-"]:hover,
    .btn-add-income-gradient:hover,
    .pay-generate-btn:hover,
    .action-sky-btn:hover,
    .confirm-cod-btn:hover,
    .month-chip-btn.selected:hover,
    .breakdown-chip-btn.active:hover,
    .marks-tab-btn.active:hover,
    .add-marks-btn:hover,
    .btn-view-paper-gradient:hover,
    button.mark-attendance-btn:hover:not(:disabled),
    .mark-attendance-btn:hover,
    button.refresh-btn-gradient:hover:not(:disabled),
    .refresh-btn-gradient:hover,
    button[class*="bg-[#0B4F8A]"]:hover:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *),
    a[class*="bg-[#0B4F8A]"]:hover:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *),
    button[class*="bg-sky-600"]:hover:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *):not([class*="id-card"] *),
    a[class*="bg-sky-600"]:hover:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *):not([class*="id-card"] *),
    [class*="hover:bg-[#083c68]"]:hover:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *),
    [class*="hover:bg-[#083B66]"]:hover:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *),
    [class*="hover:bg-sky-700"]:hover:not(.physical-id-card-preview *):not([class*="id-card-mockup"] *):not([class*="id-card"] *),
    .hero-cta-btn:hover:not(:disabled),
    button.hero-cta-btn:hover:not(:disabled),
    .landing-upload-btn:hover:not(:disabled),
    button.landing-upload-btn:hover:not(:disabled) {
      background: linear-gradient(135deg, ${primaryHoverColor} 0%, ${primaryColor} 100%) !important;
      background-color: ${primaryHoverColor} !important;
      border-color: ${primaryHoverColor} !important;
      color: #FFFFFF !important;
      box-shadow: 0 6px 18px ${primaryColor}50 !important;
    }

    /* Secondary, Outline, and Report buttons across all pages */
    button.report-btn-outlined,
    button.btn-report-outlined,
    button.btn-leave-policy-settings,
    button.btn-filtered-report-amber,
    button.btn-add-advance-amber,
    button.receipt-action-btn,
    button.reissue-toggle-btn,
    button.change-student-btn,
    button.switch-student-btn,
    button.back-to-dir-btn,
    button.btn-action-edit-tint,
    button.btn-break-toggle,
    button.btn-clock-out-outlined,
    button.view-activity-btn,
    .view-activity-btn,
    button.report-btn,
    .report-btn,
    button.btn-download-breakdown-pdf,
    .btn-download-breakdown-pdf,
    button.btn-cards-header-action,
    .btn-cards-header-action,
    button.ep-view-btn,
    .ep-view-btn,
    button[class*="report-btn"],
    button[class*="-outlined"],
    button[class*="btn-outline"],
    button[class*="btn-secondary"],
    .report-btn-outlined,
    .btn-report-outlined,
    .btn-leave-policy-settings,
    .btn-outline,
    .btn-secondary {
      background: transparent !important;
      color: ${primaryColor} !important;
      border: 1.5px solid ${primaryColor} !important;
    }

    button.report-btn-outlined:hover:not(:disabled),
    button.btn-report-outlined:hover:not(:disabled),
    button.btn-leave-policy-settings:hover:not(:disabled),
    button.btn-filtered-report-amber:hover:not(:disabled),
    button.btn-add-advance-amber:hover:not(:disabled),
    button.receipt-action-btn:hover:not(:disabled),
    button.reissue-toggle-btn:hover:not(:disabled),
    button.change-student-btn:hover:not(:disabled),
    button.switch-student-btn:hover:not(:disabled),
    button.back-to-dir-btn:hover:not(:disabled),
    button.btn-action-edit-tint:hover:not(:disabled),
    button.btn-break-toggle:hover:not(:disabled),
    button.btn-clock-out-outlined:hover:not(:disabled),
    button.view-activity-btn:hover:not(:disabled),
    .view-activity-btn:hover,
    button.btn-cards-header-action:hover:not(:disabled),
    .btn-cards-header-action:hover,
    .btn-cards-header-action.is-active,
    button.ep-view-btn:hover:not(:disabled),
    .ep-view-btn:hover,
    button[class*="report-btn"]:hover:not(:disabled),
    button[class*="-outlined"]:hover:not(:disabled),
    button[class*="btn-outline"]:hover:not(:disabled),
    button[class*="btn-secondary"]:hover:not(:disabled),
    .report-btn-outlined:hover,
    .btn-report-outlined:hover,
    .btn-leave-policy-settings:hover,
    .btn-outline:hover,
    .btn-secondary:hover {
      background: ${primarySoftColor || '#E0F4FE'} !important;
      color: ${primaryHoverColor} !important;
      border-color: ${primaryHoverColor} !important;
    }

    /* Top Banners & Headers across portal */
    .attendance-header-banner,
    .admin-header-banner,
    [class*="-header-banner"] {
      background: linear-gradient(135deg, ${primaryColor} 0%, ${primaryHoverColor} 60%, #0f172a 100%) !important;
    }

    /* Underline / outline tabs across all pages (Student directory, Profile, Class) */
    html:not(.dark) .student-tab-btn.active,
    html:not(.dark) .profile-tab-btn.active,
    html:not(.dark) .class-tab-btn.active {
      color: ${primaryColor} !important;
      border-bottom-color: ${primaryColor} !important;
    }

    /* Pill-style active tabs with solid background (Attendance, Marks, Breakdown chips, Month picker) MUST have white text on all children */
    html:not(.dark) .attendance-tab-switcher .att-tab-btn.active,
    html:not(.dark) .attendance-tab-switcher .att-tab-btn.active *,
    html:not(.dark) .att-tab-btn.active,
    html:not(.dark) .att-tab-btn.active *,
    html:not(.dark) .marks-tab-btn.active,
    html:not(.dark) .marks-tab-btn.active *,
    html:not(.dark) .breakdown-chip-btn.active,
    html:not(.dark) .breakdown-chip-btn.active *,
    html:not(.dark) .month-chip-btn.selected,
    html:not(.dark) .month-chip-btn.selected *,
    .attendance-tab-switcher .att-tab-btn.active,
    .attendance-tab-switcher .att-tab-btn.active *,
    .att-tab-btn.active,
    .att-tab-btn.active *,
    .marks-tab-btn.active,
    .marks-tab-btn.active *,
    .breakdown-chip-btn.active,
    .breakdown-chip-btn.active *,
    .month-chip-btn.selected,
    .month-chip-btn.selected * {
      color: #ffffff !important;
    }

    .attendance-tab-switcher .att-tab-btn.active,
    .att-tab-btn.active,
    .marks-tab-btn.active,
    .breakdown-chip-btn.active,
    .month-chip-btn.selected {
      background: ${primaryColor} !important;
      background-color: ${primaryColor} !important;
    }

    /* Inactive pill tabs text color */
    html:not(.dark) .attendance-tab-switcher .att-tab-btn:not(.active),
    html:not(.dark) .attendance-tab-switcher .att-tab-btn:not(.active) *,
    html:not(.dark) .att-tab-btn:not(.active),
    html:not(.dark) .att-tab-btn:not(.active) *,
    html:not(.dark) .marks-tab-btn:not(.active),
    html:not(.dark) .marks-tab-btn:not(.active) * {
      color: #475569 !important;
    }

    html:not(.dark) .attendance-tab-switcher .att-tab-btn:not(.active):hover,
    html:not(.dark) .attendance-tab-switcher .att-tab-btn:not(.active):hover *,
    html:not(.dark) .att-tab-btn:not(.active):hover,
    html:not(.dark) .att-tab-btn:not(.active):hover *,
    html:not(.dark) .marks-tab-btn:not(.active):hover,
    html:not(.dark) .marks-tab-btn:not(.active):hover * {
      color: #0f172a !important;
    }

    /* Pill tab badges */
    html:not(.dark) .attendance-tab-switcher .att-tab-btn.active .tab-badge,
    html:not(.dark) .att-tab-btn.active .tab-badge,
    .attendance-tab-switcher .att-tab-btn.active .tab-badge,
    .att-tab-btn.active .tab-badge {
      background: rgba(255, 255, 255, 0.25) !important;
      color: #ffffff !important;
    }

    html:not(.dark) .marks-tab-btn.active .marks-tab-count-badge,
    .marks-tab-btn.active .marks-tab-count-badge {
      background: #ffffff !important;
      color: ${primaryColor} !important;
    }

    /* Soft tint action buttons and badges (Marks view/edit, refresh, student id badge, count badges) */
    .marks-refresh-btn,
    button.marks-refresh-btn,
    .marks-action-btn.view-btn,
    .marks-action-btn.edit-btn,
    .student-id-monospace-badge,
    .count-badge,
    .submissions-hint-icon {
      background: ${primarySoftColor || '#E0F4FE'} !important;
      color: ${primaryColor} !important;
      border-color: ${primarySoftColor || '#bae6fd'} !important;
    }

    .marks-refresh-btn:hover,
    button.marks-refresh-btn:hover,
    .marks-action-btn.view-btn:hover:not(:disabled),
    .marks-action-btn.edit-btn:hover {
      background: ${primaryColor} !important;
      color: #ffffff !important;
      border-color: ${primaryColor} !important;
    }

    .month-chip-btn:hover .chip-empty-dot {
      background: ${primaryColor} !important;
    }

    .total-amount,
    .marks-count-badge strong,
    .td-percentage-primary,
    .submissions-hint-highlight {
      color: ${primaryColor} !important;
    }

    html:not(.dark) .student-tab-btn.active .tab-pill-badge,
    html:not(.dark) .tab-pill-badge,
    html:not(.dark) .policy-count-pill {
      background-color: ${primaryColor} !important;
      color: #ffffff !important;
    }

    /* Sidebar Active Item */
    html:not(.dark) .nav-item.active,
    html:not(.dark) .student-nav-item.active,
    html:not(.dark) [class*="nav-item"].active {
      background: ${primarySoftColor || '#EFF6FF'} !important;
      color: ${primaryColor || '#0A2540'} !important;
    }
    html:not(.dark) .nav-item.active .nav-icon,
    html:not(.dark) .nav-item.active svg,
    html:not(.dark) .student-nav-item.active svg,
    html:not(.dark) [class*="nav-item"].active svg {
      stroke: ${primaryColor || '#0A2540'} !important;
      color: ${primaryColor || '#0A2540'} !important;
    }
    html:not(.dark) .nav-item.active .nav-label,
    html:not(.dark) .student-nav-item.active span {
      color: ${primaryColor || '#0A2540'} !important;
    }

    /* =========================================================
       DARK MODE GLOBAL THEME OVERRIDES (ALL PAGES & COMPONENTS)
       ========================================================= */
    html.dark {
      --primary: ${darkPrimaryColor || '#38BDF8'} !important;
      --primary-hover: ${darkPrimaryColor || '#38BDF8'} !important;
      --primary-navy: ${darkPrimaryColor || '#38BDF8'} !important;
      --bg-page: ${darkPageBgColor || '#0A1220'} !important;
      --bg-surface: ${darkCardBgColor || '#111C2E'} !important;
      --text-main: ${darkTextColor || '#E8EEF8'} !important;
      --heading-color: ${darkHeadingColor || '#FFFFFF'} !important;
    }

    html.dark body:not(.auth-wrapper),
    html.dark .student-layout,
    html.dark .student-portal,
    html.dark .student-content,
    html.dark .classes-page,
    html.dark .courses-page,
    html.dark .ep-page,
    html.dark .ep-main,
    html.dark .ep-content,
    html.dark .admin-dashboard,
    html.dark .admin-content,
    html.dark .admin-dashboard-container {
      background-color: ${darkPageBgColor || '#0A1220'} !important;
      color: ${darkTextColor || '#E8EEF8'} !important;
    }

    html.dark .student-layout [class*="-card"]:not(.btn):not(.btn-action):not(.badge):not(.status-badge):not(.preset-color-dots):not(.physical-id-card-preview):not(.physical-id-card-preview *):not([class*="id-card"]):not([class*="id-card"] *),
    html.dark .admin-content [class*="-card"]:not(.btn):not(.btn-action):not(.badge):not(.status-badge):not(.preset-color-dots):not(.physical-id-card-preview):not(.physical-id-card-preview *):not([class*="id-card"]):not([class*="id-card"] *),
    html.dark .metric-card,
    html.dark .dashboard-card,
    html.dark .profile-card,
    html.dark .table-card,
    html.dark .table-responsive-wrapper,
    html.dark .ep-card,
    html.dark .ep-form-container,
    html.dark .ep-filters,
    html.dark .ep-q-card {
      background-color: ${darkCardBgColor || '#111C2E'} !important;
    }

    html.dark .student-layout h1:not(.student-portal-id-card *):not(.id-card-mockup *),
    html.dark .student-layout h2:not(.student-portal-id-card *):not(.id-card-mockup *),
    html.dark .student-layout h3:not(.student-portal-id-card *):not(.id-card-mockup *),
    html.dark .student-layout h4:not(.student-portal-id-card *):not(.id-card-mockup *),
    html.dark .student-layout h5:not(.student-portal-id-card *):not(.id-card-mockup *),
    html.dark .student-layout h6:not(.student-portal-id-card *):not(.id-card-mockup *),
    html.dark .admin-content h1:not(.id-card-mockup *),
    html.dark .admin-content h2:not(.id-card-mockup *),
    html.dark .admin-content h3:not(.id-card-mockup *),
    html.dark .ep-header h1,
    html.dark .ep-form-container h2,
    html.dark .ep-card-title {
      color: ${darkHeadingColor || '#FFFFFF'} !important;
    }

    html.dark .nav-item.active,
    html.dark .student-nav-item.active,
    html.dark [class*="nav-item"].active {
      background: rgba(56, 189, 248, 0.15) !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .nav-item.active .nav-icon,
    html.dark .nav-item.active svg,
    html.dark .student-nav-item.active svg,
    html.dark [class*="nav-item"].active svg {
      stroke: ${darkPrimaryColor || '#38BDF8'} !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .nav-item.active .nav-label,
    html.dark .student-nav-item.active span {
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }

    html.dark .profile-tab-btn.active,
    html.dark .class-tab-btn.active,
    html.dark [class*="-tab-btn"].active,
    html.dark [class*="-tab"].active:not(.nav-item) {
      color: ${darkPrimaryColor || '#38BDF8'} !important;
      border-bottom-color: ${darkPrimaryColor || '#38BDF8'} !important;
    }

    html.dark button.report-btn-outlined,
    html.dark button.btn-report-outlined,
    html.dark button.btn-leave-policy-settings,
    html.dark button.receipt-action-btn,
    html.dark .receipt-action-btn,
    html.dark button.reissue-toggle-btn,
    html.dark .reissue-toggle-btn,
    html.dark button.change-student-btn,
    html.dark .change-student-btn,
    html.dark button.switch-student-btn,
    html.dark button.back-to-dir-btn,
    html.dark button.btn-break-toggle,
    html.dark button.btn-clock-out-outlined,
    html.dark button[class*="report-btn"],
    html.dark button[class*="-outlined"],
    html.dark button[class*="btn-outline"],
    html.dark button[class*="btn-secondary"] {
      background: rgba(56, 189, 248, 0.08) !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
      border: 1.5px solid ${darkPrimaryColor || '#38BDF8'} !important;
    }

    html.dark button.report-btn-outlined:hover,
    html.dark button.btn-report-outlined:hover,
    html.dark button.btn-leave-policy-settings:hover,
    html.dark button.receipt-action-btn:hover,
    html.dark .receipt-action-btn:hover,
    html.dark button.reissue-toggle-btn:hover,
    html.dark .reissue-toggle-btn:hover,
    html.dark button.change-student-btn:hover,
    html.dark .change-student-btn:hover,
    html.dark button.switch-student-btn:hover,
    html.dark button.back-to-dir-btn:hover,
    html.dark button[class*="report-btn"]:hover,
    html.dark button[class*="-outlined"]:hover,
    html.dark button[class*="btn-outline"]:hover,
    html.dark button[class*="btn-secondary"]:hover {
      background: rgba(56, 189, 248, 0.18) !important;
      color: #ffffff !important;
    }

    html.dark .stat-card-icon-bubble,
    html.dark div.stat-card-icon-bubble {
      background-color: ${darkPrimaryColor || '#38BDF8'}26 !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }

    html.dark .analytics-hero-banner {
      background: linear-gradient(135deg, ${darkPrimaryColor || '#38BDF8'} 0%, ${primaryColor || '#083B66'} 100%) !important;
      border: 1px solid rgba(255, 255, 255, 0.25) !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4) !important;
    }

    html.dark .analytics-standing-badge {
      background: rgba(255, 255, 255, 0.22) !important;
      border: 1px solid rgba(255, 255, 255, 0.35) !important;
      color: #ffffff !important;
    }
    html.dark .analytics-standing-badge * {
      color: #ffffff !important;
    }

    html.dark .analytics-hero-title,
    html.dark .analytics-hero-title *,
    html.dark .analytics-student-name,
    html.dark .analytics-hero-desc,
    html.dark .analytics-hero-banner p {
      color: #ffffff !important;
      text-shadow: none !important;
    }

    html.dark .analytics-back-btn {
      background: rgba(255, 255, 255, 0.2) !important;
      border: 1px solid rgba(255, 255, 255, 0.35) !important;
      color: #ffffff !important;
    }

    html.dark .analytics-back-btn:hover {
      background-color: #ffffff !important;
      border-color: #ffffff !important;
      color: #0b1120 !important;
    }

    html.dark .analytics-download-btn {
      background: #ffffff !important;
      color: ${darkPrimaryColor || '#0B4F8A'} !important;
      border: 1.5px solid rgba(255, 255, 255, 0.95) !important;
      font-weight: 700 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3) !important;
    }
    html.dark .analytics-download-btn svg {
      color: ${darkPrimaryColor || '#0B4F8A'} !important;
    }
    html.dark .analytics-download-btn:hover:not(:disabled) {
      background: rgba(255, 255, 255, 0.92) !important;
      transform: translateY(-1px);
    }

    /* Topbar Profile Trigger & Dropdown Menu Dynamic Theme */
    .student-topbar .topbar-profile-trigger.active,
    .student-topbar .topbar-profile-trigger:hover,
    .topbar-profile-trigger.active,
    .topbar-profile-trigger:hover {
      background: ${primarySoftColor} !important;
      border-color: ${primaryColor} !important;
    }
    .student-topbar .profile-avatar-gradient,
    .profile-avatar-gradient {
      background: linear-gradient(135deg, ${primaryColor} 0%, ${primaryHoverColor || primaryColor} 100%) !important;
      color: #ffffff !important;
    }
    .student-topbar .topbar-profile-trigger:hover .profile-chevron-icon,
    .student-topbar .profile-chevron-icon.rotated,
    .topbar-profile-trigger:hover .profile-chevron-icon,
    .profile-chevron-icon.rotated {
      stroke: ${primaryColor} !important;
    }
    .student-topbar .meta-role-pill,
    .meta-role-pill {
      background: ${primarySoftColor} !important;
      color: ${primaryColor} !important;
    }
    .student-topbar .dropdown-action-btn:not(.logout-action-btn):hover,
    .dropdown-action-btn:not(.logout-action-btn):hover {
      background: ${primarySoftColor} !important;
      color: ${primaryColor} !important;
    }
    .student-topbar .dropdown-action-btn:not(.logout-action-btn):hover svg,
    .dropdown-action-btn:not(.logout-action-btn):hover svg {
      stroke: ${primaryColor} !important;
    }

    /* Dark Mode Topbar Profile Trigger & Dropdown Menu */
    html.dark .student-topbar .topbar-profile-trigger.active,
    html.dark .student-topbar .topbar-profile-trigger:hover,
    html.dark .topbar-profile-trigger.active,
    html.dark .topbar-profile-trigger:hover {
      background: rgba(56, 189, 248, 0.12) !important;
      border-color: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .student-topbar .profile-avatar-gradient,
    html.dark .profile-avatar-gradient {
      background: linear-gradient(135deg, ${darkPrimaryColor || '#38BDF8'} 0%, ${primaryColor} 100%) !important;
      color: #ffffff !important;
    }
    html.dark .student-topbar .topbar-profile-trigger:hover .profile-chevron-icon,
    html.dark .student-topbar .profile-chevron-icon.rotated,
    html.dark .topbar-profile-trigger:hover .profile-chevron-icon,
    html.dark .profile-chevron-icon.rotated {
      stroke: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .student-topbar .meta-role-pill,
    html.dark .meta-role-pill {
      background: rgba(56, 189, 248, 0.15) !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .student-topbar .dropdown-action-btn:not(.logout-action-btn):hover,
    html.dark .dropdown-action-btn:not(.logout-action-btn):hover {
      background: rgba(56, 189, 248, 0.12) !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .student-topbar .dropdown-action-btn:not(.logout-action-btn):hover svg,
    html.dark .dropdown-action-btn:not(.logout-action-btn):hover svg {
      stroke: ${darkPrimaryColor || '#38BDF8'} !important;
    }

    /* Notifications Dropdown Panel Dynamic Theme */
    .student-topbar .topbar-bell-btn.active,
    .topbar-bell-btn.active {
      background: ${primarySoftColor} !important;
      border-color: ${primaryColor} !important;
      color: ${primaryColor} !important;
    }
    .student-topbar .unread-pill,
    .unread-pill {
      background: ${primarySoftColor} !important;
      color: ${primaryColor} !important;
    }
    .student-topbar .mark-all-btn,
    .mark-all-btn {
      color: ${primaryColor} !important;
    }
    .student-topbar .mark-all-btn:hover,
    .mark-all-btn:hover {
      color: ${primaryHoverColor || primaryColor} !important;
    }
    .student-topbar .notif-item.unread,
    .notif-item.unread {
      background: ${primarySoftColor} !important;
    }
    .student-topbar .notif-item.unread:hover,
    .notif-item.unread:hover {
      background: ${primarySoftColor} !important;
    }
    .student-topbar .notif-blue-dot,
    .notif-blue-dot {
      background: ${primaryColor} !important;
    }
    .student-topbar .view-all-notifs-btn:hover,
    .view-all-notifs-btn:hover {
      color: ${primaryColor} !important;
    }
    .student-topbar .notif-badge-icon.student,
    .student-topbar .notif-badge-icon.class,
    .notif-badge-icon.student,
    .notif-badge-icon.class {
      background: ${primarySoftColor} !important;
    }
    .student-topbar .notif-badge-icon.student svg,
    .student-topbar .notif-badge-icon.class svg,
    .notif-badge-icon.student svg,
    .notif-badge-icon.class svg {
      stroke: ${primaryColor} !important;
    }

    /* Dark Mode Notifications */
    html.dark .student-topbar .topbar-bell-btn.active,
    html.dark .topbar-bell-btn.active {
      background: rgba(56, 189, 248, 0.12) !important;
      border-color: ${darkPrimaryColor || '#38BDF8'} !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .student-topbar .unread-pill,
    html.dark .unread-pill {
      background: rgba(56, 189, 248, 0.15) !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .student-topbar .mark-all-btn,
    html.dark .mark-all-btn {
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .student-topbar .notif-item.unread,
    html.dark .notif-item.unread {
      background: rgba(56, 189, 248, 0.10) !important;
    }
    html.dark .student-topbar .notif-blue-dot,
    html.dark .notif-blue-dot {
      background: ${darkPrimaryColor || '#38BDF8'} !important;
    }
    html.dark .student-topbar .view-all-notifs-btn:hover,
    html.dark .view-all-notifs-btn:hover {
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }

    /* All Dropdown Selects & Options Dynamic Theme */
    select,
    .toolbar-filter-select,
    .status-filter-select,
    .leave-filter-select,
    .filter-select-wrapper select,
    .form-select,
    .custom-select {
      accent-color: ${primaryColor} !important;
    }

    select:focus,
    .toolbar-filter-select:focus,
    .status-filter-select:focus,
    .leave-filter-select:focus,
    .filter-select-wrapper select:focus,
    .form-select:focus,
    .custom-select:focus {
      border-color: ${primaryColor} !important;
      outline-color: ${primaryColor} !important;
      box-shadow: 0 0 0 3px ${primarySoftColor} !important;
    }

    .filter-select-wrapper:hover .filter-select-arrow,
    .filter-select-wrapper:focus-within .filter-select-arrow {
      color: ${primaryColor} !important;
    }

    .filter-toolbar-title svg {
      stroke: ${primaryColor} !important;
    }

    .filter-results-badge {
      background: ${primarySoftColor} !important;
      color: ${primaryColor} !important;
      border-color: ${primarySoftColor} !important;
    }

    select option {
      background-color: var(--card-bg, #ffffff);
      color: var(--text-main, #0f172a);
      padding: 8px 12px;
    }

    select option:checked {
      background-color: ${primaryColor} !important;
      background: ${primaryColor} linear-gradient(0deg, ${primaryColor} 0%, ${primaryColor} 100%) !important;
      color: #ffffff !important;
    }

    select option:hover,
    select option:focus {
      background-color: ${primarySoftColor} !important;
      color: ${primaryColor} !important;
    }

    /* Custom Dropdown Items */
    .dropdown-item:hover,
    .custom-dropdown .dropdown-item:hover,
    .report-dropdown-item:hover {
      background: ${primarySoftColor} !important;
      color: ${primaryColor} !important;
    }

    /* Dark Mode Dropdown Options */
    html.dark select,
    html.dark .toolbar-filter-select,
    html.dark .status-filter-select,
    html.dark .leave-filter-select,
    html.dark .filter-select-wrapper select {
      accent-color: ${darkPrimaryColor || '#38BDF8'} !important;
    }

    html.dark select:focus,
    html.dark .toolbar-filter-select:focus,
    html.dark .status-filter-select:focus,
    html.dark .leave-filter-select:focus,
    html.dark .filter-select-wrapper select:focus {
      border-color: ${darkPrimaryColor || '#38BDF8'} !important;
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.18) !important;
    }

    html.dark .filter-select-wrapper:hover .filter-select-arrow,
    html.dark .filter-select-wrapper:focus-within .filter-select-arrow {
      color: ${darkPrimaryColor || '#38BDF8'} !important;
    }

    html.dark .filter-toolbar-title svg {
      stroke: ${darkPrimaryColor || '#38BDF8'} !important;
    }

    html.dark .filter-results-badge {
      background: rgba(56, 189, 248, 0.15) !important;
      color: ${darkPrimaryColor || '#38BDF8'} !important;
      border-color: rgba(56, 189, 248, 0.25) !important;
    }

    html.dark select option {
      background-color: #0f172a !important;
      color: #f8fafc !important;
    }

    html.dark select option:checked {
      background-color: ${darkPrimaryColor || '#38BDF8'} !important;
      background: ${darkPrimaryColor || '#38BDF8'} linear-gradient(0deg, ${darkPrimaryColor || '#38BDF8'} 0%, ${darkPrimaryColor || '#38BDF8'} 100%) !important;
      color: #ffffff !important;
    }

    html.dark select option:hover,
    html.dark select option:focus,
    html.dark .dropdown-item:hover,
    html.dark .custom-dropdown .dropdown-item:hover,
    html.dark .report-dropdown-item:hover {
      background: rgba(56, 189, 248, 0.18) !important;
      color: #ffffff !important;
    }
  `;

  styleEl.textContent = css;

  // 4. Save to localStorage for instant hydration
  try {
    localStorage.setItem('lms_theme_config', JSON.stringify(safeConfig));
  } catch (e) {}

  // 5. Broadcast to any other listeners / tabs
  try {
    window.dispatchEvent(new CustomEvent('lms-theme-updated', { detail: safeConfig }));
  } catch (e) {}
};
