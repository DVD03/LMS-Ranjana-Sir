import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { MapPin, Phone, Mail } from 'lucide-react';

const PublicFooter = () => {
  const { instituteName, logoUrl, landingPageConfig } = useSettings();

  const config = {
    phone: landingPageConfig?.phone || '+94 11 234 5678',
    email: landingPageConfig?.email || 'info@educoinstitute.lk',
    address: landingPageConfig?.address || 'No. 45, Peradeniya Road, Kandy, Sri Lanka',
    footerBio: landingPageConfig?.footerBio || "Sri Lanka's leading institute providing structured, innovative, and results-oriented education for O/L and A/L students.",
    facebookUrl: landingPageConfig?.facebookUrl || '#facebook',
    youtubeUrl: landingPageConfig?.youtubeUrl || '#youtube',
    instagramUrl: landingPageConfig?.instagramUrl || '#instagram',
    footerCopyright: landingPageConfig?.footerCopyright || 'All rights reserved. Powered by Sri Lanka Education Systems.',
  };

  const curriculumList = landingPageConfig?.footerCurriculum
    ? landingPageConfig.footerCurriculum.split('\n').map(s => s.trim()).filter(Boolean)
    : [
        'English Language & Literature',
        'Combined Mathematics',
        'Physics & Chemistry',
        'Biology & Agricultural Science',
        'Information Technology (ICT)',
        'Accounting & Business Studies'
      ];

  return (
    <footer
      style={{ backgroundColor: 'var(--primary-hover, var(--primary, #0C2340))', color: '#FFFFFF' }}
      className="landing-footer-banner border-t border-white/15 pt-16 pb-8 px-6 sm:px-8 transition-colors"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
        {/* Col 1: Brand & Bio */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-sm p-1">
              <img
                src={logoUrl}
                alt="Logo"
                className="w-full h-full object-contain"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <span style={{ color: '#FFFFFF' }} className="font-extrabold text-xl tracking-tight">
              {instituteName}
            </span>
          </div>
          <p style={{ color: 'rgba(255, 255, 255, 0.9)' }} className="text-xs sm:text-sm leading-relaxed mb-6">
            {config.footerBio}
          </p>
          <div className="flex items-center gap-3">
            <span style={{ color: 'rgba(255, 255, 255, 0.8)' }} className="text-xs font-semibold">Follow Us:</span>
            <div className="flex items-center gap-2">
              <a
                href={config.facebookUrl}
                target={config.facebookUrl.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF' }}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-80 text-xs font-bold"
                title="Facebook"
              >
                fb
              </a>
              <a
                href={config.youtubeUrl}
                target={config.youtubeUrl.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF' }}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-80 text-xs font-bold"
                title="YouTube"
              >
                yt
              </a>
              <a
                href={config.instagramUrl}
                target={config.instagramUrl.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#FFFFFF' }}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-80 text-xs font-bold"
                title="Instagram"
              >
                ig
              </a>
            </div>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h4 style={{ color: '#FFFFFF' }} className="font-bold text-sm tracking-wider uppercase mb-4">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 text-xs sm:text-sm">
            <li><Link to="/" style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="hover:!text-white transition-colors">Home</Link></li>
            <li><Link to="/about" style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="hover:!text-white transition-colors">About Us</Link></li>
            <li><Link to="/subjects" style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="hover:!text-white transition-colors">Subjects & Modules</Link></li>
            <li><Link to="/teachers" style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="hover:!text-white transition-colors">Our Teachers</Link></li>
            <li><Link to="/results" style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="hover:!text-white transition-colors">Exam Results</Link></li>
            <li><Link to="/news" style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="hover:!text-white transition-colors">News & Events</Link></li>
            <li><Link to="/gallery" style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="hover:!text-white transition-colors">Institute Gallery</Link></li>
            <li><Link to="/contact" style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="hover:!text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        {/* Col 3: Subjects List */}
        <div>
          <h4 style={{ color: '#FFFFFF' }} className="font-bold text-sm tracking-wider uppercase mb-4">
            Core Curriculum
          </h4>
          <ul style={{ color: 'rgba(255, 255, 255, 0.88)' }} className="space-y-2.5 text-xs sm:text-sm">
            {curriculumList.map((sub, idx) => (
              <li key={idx}>{sub}</li>
            ))}
          </ul>
        </div>

        {/* Col 4: Contact Info */}
        <div>
          <h4 style={{ color: '#FFFFFF' }} className="font-bold text-sm tracking-wider uppercase mb-4">
            Get In Touch
          </h4>
          <ul className="space-y-3 text-xs sm:text-sm">
            <li className="flex items-start gap-2.5" style={{ color: 'rgba(255, 255, 255, 0.88)' }}>
              <MapPin size={16} className="text-white shrink-0 mt-0.5" />
              <span>{config.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-white shrink-0" />
              <a
                href={`tel:${config.phone.replace(/\s+/g, '')}`}
                style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                className="hover:!text-white transition-colors"
              >
                {config.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-white shrink-0" />
              <a
                href={`mailto:${config.email}`}
                style={{ color: 'rgba(255, 255, 255, 0.95)' }}
                className="hover:!text-white transition-colors"
              >
                {config.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{ color: 'rgba(255, 255, 255, 0.75)' }}
        className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
      >
        <p>© {new Date().getFullYear()} {instituteName}. {config.footerCopyright}</p>
        <div className="flex items-center gap-4">
          <Link to="/student/login" style={{ color: 'rgba(255, 255, 255, 0.9)' }} className="hover:!text-white transition-colors">
            Student Portal
          </Link>
          <span>•</span>
          <Link
            to="/admin/login"
            style={{ color: 'rgba(255, 255, 255, 0.9)' }}
            className="hover:!text-white transition-colors font-semibold"
          >
            Admin / Staff Portal
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
