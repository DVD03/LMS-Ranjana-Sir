import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import PublicNavbar from './PublicNavbar';
import PublicFooter from './PublicFooter';
import { ArrowUp } from 'lucide-react';

const PublicLayout = () => {
  const { pathname } = useLocation();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const mainRef = useRef(null);
  const progressRef = useRef(null);

  // Scroll-reveal: sections (after the hero) and their card grids animate in as they enter the screen
  useEffect(() => {
    const root = mainRef.current;
    if (!root) return undefined;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') return undefined;

    let observer;
    const timer = window.setTimeout(() => {
      const targets = [];
      const sections = Array.from(root.querySelectorAll('section'));
      sections.forEach((section, index) => {
        if (index === 0) return; // keep the hero instantly visible
        section.classList.add('ui-reveal');
        targets.push(section);
        section.querySelectorAll('.grid').forEach((grid) => {
          if (grid.children.length >= 2 && grid.children.length <= 12) {
            grid.classList.add('ui-reveal-stagger');
            targets.push(grid);
          }
        });
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('ui-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      targets.forEach((el) => observer.observe(el));
    }, 60);

    return () => {
      window.clearTimeout(timer);
      if (observer) observer.disconnect();
      if (root) {
        root.querySelectorAll('.ui-reveal, .ui-reveal-stagger').forEach((el) => {
          el.classList.add('ui-revealed');
        });
      }
    };
  }, [pathname]);

  // Automatically scroll to top whenever the route pathname changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  // Ensure public website is always rendered in light sky-blue & white mode
  useEffect(() => {
    const wasDark = document.documentElement.classList.contains('dark');
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('dark-theme');

    return () => {
      // Restore dark mode when navigating into student/admin portals if previously saved
      try {
        const saved = localStorage.getItem('app_theme');
        if (saved === 'dark' || (wasDark && saved !== 'light')) {
          document.documentElement.classList.add('dark');
          document.body.classList.add('dark-theme');
        }
      } catch (e) {
        // ignore
      }
    };
  }, []);

  // Back to top button listener
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="public-website min-h-screen flex flex-col bg-gradient-to-b from-sky-50/60 via-white to-sky-50/60 text-slate-800 font-sans selection:bg-sky-200 selection:text-sky-900">
      <div ref={progressRef} className="ui-scroll-progress" aria-hidden="true" />
      <PublicNavbar />
      <main ref={mainRef} className="flex-1">
        <div key={pathname} className="ui-page-fade">
          <Outlet />
        </div>
      </main>
      <PublicFooter />

      {/* BACK TO TOP BUTTON */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to Top"
          style={{ backgroundColor: 'var(--primary, #0284C7)' }}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl text-white shadow-xl shadow-sky-500/25 flex items-center justify-center transition-all hover:scale-105 hover:shadow-2xl animate-in fade-in duration-200"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
};

export default PublicLayout;
