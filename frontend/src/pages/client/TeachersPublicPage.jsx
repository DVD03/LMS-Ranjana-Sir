import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { ArrowRight, Star } from 'lucide-react';
import { WaveDivider } from '../../components/client/SectionDivider';

const TeachersPublicPage = () => {
  const { instituteName, landingPageConfig } = useSettings();
  const navigate = useNavigate();

  const defaultTeachers = [
    {
      name: 'Dr. Anura Jayasinghe',
      subject: 'Combined Mathematics',
      qualifications: 'B.Sc (Hons), Ph.D. in Pure Mathematics (Peradeniya), 18+ Years Experience',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
      bio: 'Renowned author of 6 national A/L mathematics workbooks and former chief examiner consultant.',
      studentsTaught: '15,000+',
      rating: '4.95'
    },
    {
      name: 'Prof. Kamal Weerasinghe',
      subject: 'Physics & Applied Mechanics',
      qualifications: 'B.Sc (Eng) Hons, M.Sc (Physics), 22+ Years Island-wide Mentoring',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
      bio: 'Known for groundbreaking visual demonstrations of wave optics, mechanics, and particle physics.',
      studentsTaught: '20,000+',
      rating: '4.98'
    },
    {
      name: 'Mrs. Shanthi Bandara',
      subject: 'Chemistry & Bio-Chemistry',
      qualifications: 'B.Sc (Chemistry), PGDE (Colombo), 15+ Years Island Rank Mentoring',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop',
      bio: 'Mentored over 120+ island top 50 rankers with systematic organic reaction maps and past paper masterclasses.',
      studentsTaught: '12,000+',
      rating: '4.92'
    },
    {
      name: 'Mr. Nimal Perera',
      subject: 'English & Literature',
      qualifications: 'BA (Hons) English, MA (Linguistics), Cambridge CELTA Certified',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
      bio: 'Expert in communicative mastery, structured composition drills, and O/L & A/L literature analysis.',
      studentsTaught: '14,000+',
      rating: '4.90'
    },
    {
      name: 'Dr. Dilani Wickramasinghe',
      subject: 'Biology & Agricultural Science',
      qualifications: 'MBBS (Colombo), M.Sc in Molecular Biology, 14+ Years Teaching',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600&auto=format&fit=crop',
      bio: 'Specialist in genetics, histology, and high-yield structured essay answering protocols.',
      studentsTaught: '9,500+',
      rating: '4.96'
    },
    {
      name: 'Mr. Asoka Senanayake',
      subject: 'Economics & Business Studies',
      qualifications: 'B.Com (Hons), MBA, Chartered Marketer (CIM-UK)',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop',
      bio: 'Corporate advisor turned top commerce teacher with a track record of producing all-island 1st in Commerce.',
      studentsTaught: '11,000+',
      rating: '4.94'
    }
  ];

  const teachers = Array.isArray(landingPageConfig?.teachersList) && landingPageConfig.teachersList.length > 0
    ? landingPageConfig.teachersList
    : defaultTeachers;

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
              <span className="text-white">Teachers</span>
            </nav>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
            Distinguished Faculty & Mentors
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto leading-relaxed">
            Meet the renowned teachers, authors, and examiners who turn hard work into island-ranking achievements.
          </p>
        </div>

        <WaveDivider fill="#F0F9FF" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* 2. FACULTY DIRECTORY */}
      <section className="py-16 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((teacher, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-sky-100 overflow-hidden shadow-md public-card-hover flex flex-col group"
            >
              {/* Card Top Banner with Rating */}
              <div className="h-24 relative flex items-start justify-end p-3 border-b border-sky-100 bg-gradient-to-r from-sky-50 to-blue-50/70">
                <div className="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-amber-500 flex items-center gap-1 shadow-xs border border-amber-200">
                  <Star size={12} fill="currentColor" />
                  <span>{teacher.rating || '4.95'}</span>
                </div>
              </div>

              {/* Standard Circular Profile Avatar */}
              <div className="w-20 h-20 -mt-10 mx-auto rounded-full bg-white border-4 border-white shadow-md overflow-hidden relative shrink-0">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="w-full h-full bg-sky-600 text-white items-center justify-center font-black text-xl hidden">
                  {(teacher.name || 'T').replace(/^(Dr\.|Prof\.|Mr\.|Mrs\.|Ms\.)\s*/i, '').charAt(0)}
                </div>
              </div>

              <div className="p-6 pt-3 text-center flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-900 mb-1">
                    {teacher.name}
                  </h3>
                  <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 bg-sky-100 text-sky-700">
                    {teacher.subject}
                  </span>
                  <p className="text-xs font-semibold text-slate-600 mb-2 leading-relaxed">
                    {teacher.qualifications}
                  </p>
                  {teacher.bio && (
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">
                      {teacher.bio}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-sky-100 flex items-center justify-between text-left">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Mentored</span>
                    <span className="text-xs sm:text-sm font-extrabold text-sky-700">{teacher.studentsTaught || '10,000+'}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/student/register')}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-xs shadow-md shadow-sky-500/20 transition-all flex items-center gap-1.5"
                  >
                    <span>Join Class</span>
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

export default TeachersPublicPage;
