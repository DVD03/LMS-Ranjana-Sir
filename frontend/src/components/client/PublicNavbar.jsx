import React, { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  GraduationCap,
  ShieldCheck
} from 'lucide-react';

const PublicNavbar = () => {
  const { instituteName, logoUrl, landingPageConfig } = useSettings();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const phone = landingPageConfig?.phone || '+94 11 234 5678';
  const email = landingPageConfig?.email || 'info@educoinstitute.lk';
  const address = landingPageConfig?.address || 'No. 45, Peradeniya Road, Kandy, Sri Lanka';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Subjects', path: '/subjects' },
    { name: 'Teachers', path: '/teachers' },
    { name: 'Results', path: '/results' },
    { name: 'News & Events', path: '/news' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      {/* 1. TOP UTILITY HEADER */}
      <div
        style={{ backgroundColor: 'var(--primary, #0B4F8A)', color: '#FFFFFF' }}
        className="text-[13px] py-2 px-6 sm:px-8 border-b border-white/15 transition-colors hidden md:block"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Phone size={14} className="text-white/80" />
              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:underline">
                {phone}
              </a>
            </span>
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-white/80" />
              <a href={`mailto:${email}`} className="hover:underline">
                {email}
              </a>
            </span>
            <span className="flex items-center gap-2 text-white/90">
              <MapPin size={14} className="text-white/80" />
              <span className="truncate max-w-xs">{address}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold">
            <Link to="/student/login" className="hover:text-white/80 transition-colors flex items-center gap-1.5">
              <GraduationCap size={13} />
              <span>Student Portal</span>
            </Link>
            <span className="text-white/40">•</span>
            <Link to="/admin/login" className="hover:text-amber-200 text-white/95 transition-colors flex items-center gap-1.5 font-bold">
              <ShieldCheck size={13} className="text-amber-300" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN STICKY NAVIGATION BAR */}
      <header className={`sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-[#E3E8F0] dark:border-slate-800 shadow-sm transition-all duration-300 ${scrolled ? 'public-nav-scrolled' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo & Institute Name */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 border border-[#E3E8F0] dark:border-slate-700 flex items-center justify-center overflow-hidden shrink-0 shadow-sm p-1">
              <img
                src={logoUrl}
                alt="Educo Logo"
                className="w-full h-full object-contain"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <div className="flex flex-col">
              <span
                style={{ color: 'var(--primary, #0B4F8A)' }}
                className="font-extrabold text-xl leading-tight tracking-tight landing-brand-title dark:text-sky-400"
              >
                {instituteName}
              </span>
              <span className="text-[10px] font-bold text-[#64748B] dark:text-slate-400 tracking-wider uppercase">
                Sri Lanka • Education Excellence
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-6 text-[13.5px] xl:text-[14.5px] font-semibold text-[#5D6B82] dark:text-slate-300">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `transition-all py-1.5 px-0.5 relative whitespace-nowrap outline-none focus:outline-none focus:ring-0 select-none ${
                    isActive
                      ? 'font-bold text-[#0B4F8A] dark:text-sky-400'
                      : 'hover:text-[#0B4F8A] dark:hover:text-sky-400'
                  }`
                }
                style={({ isActive }) => (isActive ? { color: 'var(--primary, #0B4F8A)' } : {})}
              >
                {({ isActive }) => (
                  <>
                    <span className="whitespace-nowrap">{item.name}</span>
                    {isActive && (
                      <span
                        style={{ backgroundColor: 'var(--primary, #0B4F8A)' }}
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/student/login')}
              className="px-3.5 py-2 text-xs xl:text-sm font-bold rounded-xl text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <GraduationCap size={15} className="text-sky-600" />
              <span>Student Portal</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/login')}
              className="px-3.5 py-2 text-xs xl:text-sm font-bold rounded-xl text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
            >
              <ShieldCheck size={15} className="text-amber-500" />
              <span>Admin Login</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/student/register')}
              className="px-4 py-2 text-xs xl:text-sm font-bold text-white rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-sky-500/20 transition-all cursor-pointer"
            >
              Enroll Now
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#0E1B2E] dark:text-slate-200 hover:bg-[#F4F6FA] dark:hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#E3E8F0] px-6 py-4 shadow-lg animate-in slide-in-from-top duration-200">
            <div className="flex flex-col gap-2 font-semibold text-[#0E1B2E] text-[15px]">
              {navLinks.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `py-2 px-3 rounded-lg transition-colors ${
                      isActive
                        ? 'font-bold bg-[#E8F1FB] text-[#0B4F8A]'
                        : 'hover:bg-slate-50 text-[#5D6B82]'
                    }`
                  }
                  style={({ isActive }) =>
                    isActive
                      ? { backgroundColor: 'var(--primary-soft, #E8F1FB)', color: 'var(--primary, #0B4F8A)' }
                      : {}
                  }
                >
                  {item.name}
                </NavLink>
              ))}

              <div className="pt-3 border-t border-[#E3E8F0] flex flex-col gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/student/login');
                  }}
                  className="w-full py-2.5 rounded-xl font-bold text-center bg-sky-50 text-sky-800 border border-sky-200 flex items-center justify-center gap-2"
                >
                  <GraduationCap size={16} />
                  <span>Student Portal Login</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/admin/login');
                  }}
                  className="w-full py-2.5 rounded-xl font-bold text-center bg-slate-100 text-slate-800 border border-slate-200 flex items-center justify-center gap-2"
                >
                  <ShieldCheck size={16} className="text-amber-500" />
                  <span>Admin / Staff Login</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate('/student/register');
                  }}
                  className="w-full py-2.5 rounded-xl font-bold text-center text-white bg-gradient-to-r from-sky-500 to-blue-600"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default PublicNavbar;
