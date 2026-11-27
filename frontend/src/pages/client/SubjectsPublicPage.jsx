import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import {
  BookOpen,
  Clock,
  ArrowRight,
  Search,
  CheckCircle2,
  Filter
} from 'lucide-react';
import { WaveDivider, GlowDivider } from '../../components/client/SectionDivider';

const SubjectsPublicPage = () => {
  const { instituteName, landingPageConfig } = useSettings();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const defaultSubjects = [
    {
      id: 1,
      title: 'English Language & Literature',
      grade: 'Grade 10 - 11 & A/L',
      category: 'Languages',
      image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=800&auto=format&fit=crop',
      lessons: '24 Lessons',
      hours: '48 Hours',
      price: 'LKR 3,500 / month',
      description: 'Master spoken, written grammar, essay composition, and literary analysis with interactive paper discussions.',
      features: ['Grammar Workshops', 'Paper Classes', 'Vocabulary Booster']
    },
    {
      id: 2,
      title: 'Science & Biology',
      grade: 'Grade 10 - 11 & A/L',
      category: 'Science',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop',
      lessons: '32 Lessons',
      hours: '64 Hours',
      price: 'LKR 4,000 / month',
      description: 'In-depth conceptual understanding of physics, chemistry, and biological systems with practical video walkthroughs.',
      features: ['Practical Demonstrations', 'Unit Revisions', 'Model Papers']
    },
    {
      id: 3,
      title: 'Mathematics & Combined Maths',
      grade: 'Grade 10 - 11 & A/L',
      category: 'Mathematics',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop',
      lessons: '28 Lessons',
      hours: '56 Hours',
      price: 'LKR 4,200 / month',
      description: 'Rigorous problem-solving strategies, step-by-step calculus, trigonometry, and pure maths theorem tutorials.',
      features: ['Step-by-Step Proofs', 'Timed Mock Exams', 'Doubt Clearing']
    },
    {
      id: 4,
      title: 'Information & Communication Tech (ICT)',
      grade: 'Grade 10 - 11 & A/L',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
      lessons: '30 Lessons',
      hours: '60 Hours',
      price: 'LKR 3,800 / month',
      description: 'Covers programming fundamentals (Python/Pascal), database theory, computer networks, and web development.',
      features: ['Hands-on Coding Labs', 'Algorithm Tutorials', 'Past Paper Packs']
    },
    {
      id: 5,
      title: 'Accounting & Business Studies',
      grade: 'G.C.E. A/L Commerce',
      category: 'Commerce',
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop',
      lessons: '26 Lessons',
      hours: '52 Hours',
      price: 'LKR 3,900 / month',
      description: 'Comprehensive financial accounting statements, auditing, cost accounting, and business administration principles.',
      features: ['Balance Sheet Drills', 'Corporate Case Studies', 'Weekly Quizzes']
    },
    {
      id: 6,
      title: 'Physics & Applied Mechanics',
      grade: 'G.C.E. A/L Physical Science',
      category: 'Science',
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?q=80&w=800&auto=format&fit=crop',
      lessons: '34 Lessons',
      hours: '68 Hours',
      price: 'LKR 4,500 / month',
      description: 'Mechanics, wave optics, electricity, and nuclear physics broken down into visual, intuitive problem solving.',
      features: ['Formula Cheatsheets', 'Unit Wise Quizzes', 'Online Practical Video Labs']
    }
  ];

  const subjects = Array.isArray(landingPageConfig?.subjectsList) && landingPageConfig.subjectsList.length > 0
    ? landingPageConfig.subjectsList
    : defaultSubjects;

  const categories = ['All', 'Science', 'Mathematics', 'Languages', 'Technology', 'Commerce'];

  const filtered = subjects.filter((sub) => {
    const matchesCat = selectedCategory === 'All' || (sub.category || '').toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = !searchQuery || (sub.title || '').toLowerCase().includes(searchQuery.toLowerCase()) || (sub.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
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
              <span className="text-white">Subjects</span>
            </nav>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
            Curriculum & Academic Modules
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto leading-relaxed">
            Choose from comprehensive O/L and A/L course modules taught by Sri Lanka’s most distinguished educators.
          </p>
        </div>

        <WaveDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* 2. FILTER & SEARCH BAR (Light Sky-Blue & Crisp White) */}
      <div className="bg-white/95 backdrop-blur-md border-b border-sky-100 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-500/25'
                      : 'bg-sky-50 text-sky-800 hover:bg-sky-100 border border-sky-200/80 hover:border-sky-300'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sky-500" />
            <input
              type="text"
              placeholder="Search course title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-sky-50/50 hover:bg-white focus:bg-white border border-sky-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* 3. SUBJECTS GRID */}
      <section className="py-16 px-6 sm:px-8 max-w-7xl mx-auto">
        {filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-sky-100 p-8 shadow-sm">
            <p className="text-lg font-bold text-slate-800">No matching subjects found</p>
            <p className="text-sm text-slate-500 mt-1">Try selecting another category or clearing your search filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((sub) => (
              <div
                key={sub.id}
                className="bg-white rounded-2xl border border-sky-100 overflow-hidden shadow-md public-card-hover flex flex-col group"
              >
                <div className="relative h-52 overflow-hidden bg-sky-50">
                  <img
                    src={sub.image}
                    alt={sub.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3.5 right-3.5 bg-sky-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {sub.grade}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 mb-2 leading-snug group-hover:text-sky-600 transition-colors">
                      {sub.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {sub.description}
                    </p>

                    {Array.isArray(sub.features) && (
                      <div className="space-y-1.5 mb-5">
                        {sub.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                            <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-sky-100">
                    <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-3">
                      <span className="flex items-center gap-1.5 text-sky-700">
                        <BookOpen size={14} className="text-sky-600" />
                        {sub.lessons}
                      </span>
                      <span className="flex items-center gap-1.5 text-sky-700">
                        <Clock size={14} className="text-sky-600" />
                        {sub.hours}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs text-slate-500 font-semibold">Monthly Tuition</span>
                      <span className="text-base font-extrabold text-sky-700">
                        {sub.price}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('/student/register')}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-sm shadow-md shadow-sky-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Enroll in Module</span>
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default SubjectsPublicPage;
