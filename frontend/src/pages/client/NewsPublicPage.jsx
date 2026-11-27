import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { Calendar, ArrowRight } from 'lucide-react';
import { WaveDivider } from '../../components/client/SectionDivider';

const NewsPublicPage = () => {
  const { instituteName, landingPageConfig } = useSettings();
  const navigate = useNavigate();
  const [selectedTag, setSelectedTag] = useState('All');

  const defaultNews = [
    {
      id: 1,
      title: 'A/L Combined Mathematics 2026 Seminar Series Announced',
      date: 'October 25, 2026',
      tag: 'Seminar',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop',
      snippet: 'Registration is now open for the intensive 4-week Pure Mathematics & Applied calculus revision seminar series with Dr. Anura Jayasinghe.'
    },
    {
      id: 2,
      title: 'Online Paper Class Portal Upgraded with Automated Speed Marking',
      date: 'October 18, 2026',
      tag: 'LMS Update',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop',
      snippet: 'Students can now submit structured essay answers and receive itemized rubrics with teacher voice notes within 24 hours of submission.'
    },
    {
      id: 3,
      title: 'Annual Academic Colors & Best Achievers Award Night 2026',
      date: 'November 12, 2026',
      tag: 'Events',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop',
      snippet: 'Join us at the BMICH Main Auditorium as we felicitate island top 100 rankers with medals, full university laptops, and commendations.'
    },
    {
      id: 4,
      title: 'O/L Model Paper Discussion Series for Dec 2026 Batch',
      date: 'October 10, 2026',
      tag: 'Examination',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
      snippet: 'Over 10 comprehensive target papers with marking schemes and step-by-step video solutions now available on the Educo LMS.'
    },
    {
      id: 5,
      title: 'New Bio-Science Digital Microscopy Lab Opens at Kandy Institute',
      date: 'September 28, 2026',
      tag: 'Institute News',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop',
      snippet: 'State-of-the-art interactive lab equipment installed allowing students to record practical histology specimen captures directly to their tablets.'
    },
    {
      id: 6,
      title: 'Scholarship Admissions Open for High Achieving Students',
      date: 'September 15, 2026',
      tag: 'Scholarships',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop',
      snippet: 'Up to 100% tuition scholarships awarded based on the Educo National Aptitude Evaluation for students entering A/L 2027.'
    }
  ];

  const newsItems = Array.isArray(landingPageConfig?.newsList) && landingPageConfig.newsList.length > 0
    ? landingPageConfig.newsList
    : defaultNews;

  const tags = ['All', 'Seminar', 'LMS Update', 'Events', 'Examination', 'Institute News', 'Scholarships'];

  const filtered = selectedTag === 'All'
    ? newsItems
    : newsItems.filter(item => {
        const itemTag = (item.tag || '').toLowerCase();
        const sel = selectedTag.toLowerCase();
        if (sel === 'institute news') return itemTag === 'institute news' || itemTag === 'campus news';
        return itemTag === sel;
      });

  return (
    <div className="bg-transparent font-sans">
      {/* 1. HERO BREADCRUMB BANNER */}
      <section
        style={{
          background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 50%, #0B4F8A 100%)'
        }}
        className="py-16 sm:py-20 px-6 sm:px-8 text-white relative overflow-hidden"
      >
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center flex-wrap gap-3 mb-5">
            <nav className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/90 bg-white/15 px-4 py-1.5 rounded-full border border-white/25 backdrop-blur-md">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-white/40">›</span>
              <span className="text-white">News & Events</span>
            </nav>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
            Institute News, Seminars & Notices
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto leading-relaxed">
            Stay updated with seminar timetables, examination notifications, institute celebrations, and digital updates.
          </p>
        </div>

        <WaveDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* 2. FILTER TAGS (Light Sky-Blue & White) */}
      <div className="bg-white/95 backdrop-blur-md border-b border-sky-100 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex items-center gap-2 overflow-x-auto scrollbar-none">
          {tags.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-500/25'
                    : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200/80 hover:border-sky-300'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. NEWS GRID */}
      <section className="py-16 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-sky-100 overflow-hidden shadow-md public-card-hover flex flex-col group"
            >
              <div className="h-52 overflow-hidden bg-sky-50 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 left-3.5 bg-sky-600/90 backdrop-blur-sm text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md">
                  {item.tag}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 mb-2.5">
                    <Calendar size={13} className="text-sky-600" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900 mb-3 leading-snug group-hover:text-sky-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {item.snippet}
                  </p>
                </div>

                <div className="pt-4 border-t border-sky-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-600">Official Notice</span>
                  <button
                    type="button"
                    onClick={() => navigate('/student/login')}
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-sky-600 hover:text-sky-800 transition-colors"
                  >
                    <span>Read Details</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default NewsPublicPage;
