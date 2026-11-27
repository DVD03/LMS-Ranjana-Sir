import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { WaveDivider } from '../../components/client/SectionDivider';

const GalleryPublicPage = () => {
  const { instituteName, landingPageConfig } = useSettings();
  const [selectedFilter, setSelectedFilter] = useState('All');

  const defaultGallery = [
    {
      title: 'A/L Combined Maths Class Hall',
      category: 'Classes',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Digital IT & Computer Laboratory',
      category: 'Labs',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Academic Colors & Prize Distribution',
      category: 'Events',
      image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Island Top 10 Rankers Felicitation',
      category: 'Achievements',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Bio-Science Practical Microscope Walkthrough',
      category: 'Labs',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Student Counseling & Study Skills Workshop',
      category: 'Seminars',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Central Library & Silent Study Zones',
      category: 'Institute',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Interactive Smart Board Seminar Room',
      category: 'Classes',
      image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=800&auto=format&fit=crop'
    }
  ];

  const galleryList = Array.isArray(landingPageConfig?.galleryList) && landingPageConfig.galleryList.length > 0
    ? landingPageConfig.galleryList
    : defaultGallery;

  const filters = ['All', 'Classes', 'Labs', 'Events', 'Achievements', 'Seminars', 'Institute'];

  const filtered = selectedFilter === 'All'
    ? galleryList
    : galleryList.filter(item => {
        const cat = (item.category || '').toLowerCase();
        const sel = selectedFilter.toLowerCase();
        if (sel === 'institute') return cat === 'institute' || cat === 'campus';
        return cat === sel;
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
              <span className="text-white">Gallery</span>
            </nav>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
            Institute Life & Memories
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto leading-relaxed">
            Take a visual tour through our state-of-the-art auditoriums, labs, study halls, and prize award ceremonies.
          </p>
        </div>

        <WaveDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* 2. FILTER TABS (Light Sky-Blue & White) */}
      <div className="bg-white/95 backdrop-blur-md border-b border-sky-100 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
          {filters.map((fil) => {
            const isActive = selectedFilter === fil;
            return (
              <button
                key={fil}
                type="button"
                onClick={() => setSelectedFilter(fil)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-500/25'
                    : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200/80 hover:border-sky-300'
                }`}
              >
                {fil}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. GALLERY PHOTO GRID */}
      <section className="py-16 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-sky-100 shadow-md public-card-hover group flex flex-col"
            >
              <div className="h-56 overflow-hidden bg-sky-50 relative">
                <img
                  src={item.image}
                  alt={item.title || `Institute photo ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-sky-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-xs font-semibold">{item.title}</span>
                </div>
              </div>
              <div className="p-3.5 bg-white border-t border-sky-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 truncate">{item.title}</span>
                <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full uppercase">
                  {item.category || 'Institute'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default GalleryPublicPage;
