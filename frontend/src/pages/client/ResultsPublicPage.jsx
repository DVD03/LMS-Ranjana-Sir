import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { Trophy, ArrowRight } from 'lucide-react';
import { WaveDivider, GlowDivider } from '../../components/client/SectionDivider';

const ResultsPublicPage = () => {
  const { instituteName, landingPageConfig } = useSettings();
  const navigate = useNavigate();

  const config = {
    resultsHeading: landingPageConfig?.resultsHeading || 'Celebrating Island & District Best Ranks',
    resultsSubtext: landingPageConfig?.resultsSubtext || 'In the latest G.C.E. Advanced Level & Ordinary Level examinations, Educo Institute students achieved over 450+ 3A Passes and numerous top-tier university selections.',
    resultsStat1Number: landingPageConfig?.resultsStat1Number || '#1',
    resultsStat1Label: landingPageConfig?.resultsStat1Label || 'District Rank - Combined Maths',
    resultsStat2Number: landingPageConfig?.resultsStat2Number || '#4',
    resultsStat2Label: landingPageConfig?.resultsStat2Label || 'Island Rank - Bio Science',
    resultsStat3Number: landingPageConfig?.resultsStat3Number || '89%',
    resultsStat3Label: landingPageConfig?.resultsStat3Label || 'A & B Grade Percentage',
  };

  const defaultTopAchievers = [
    {
      name: 'Kavindu Senarathne',
      exam: 'G.C.E. A/L 2025',
      stream: 'Physical Science (Maths)',
      rank: 'District 1st • Island 5th',
      results: '3A (Combined Maths A, Physics A, Chemistry A)',
      zScore: 'Z-Score: 2.8942',
      university: 'Selected for University of Moratuwa (Engineering)',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Dinithi Jayawardena',
      exam: 'G.C.E. A/L 2025',
      stream: 'Biological Science',
      rank: 'District 2nd • Island 4th',
      results: '3A (Biology A, Chemistry A, Physics A)',
      zScore: 'Z-Score: 2.9104',
      university: 'Selected for Faculty of Medicine, University of Colombo',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Tharindu Wickramasinghe',
      exam: 'G.C.E. A/L 2025',
      stream: 'Commerce Stream',
      rank: 'District 1st • Island 8th',
      results: '3A (Accounting A, Business Studies A, Economics A)',
      zScore: 'Z-Score: 2.7681',
      university: 'Selected for Faculty of Management, University of Sri Jayewardenepura',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop'
    },
    {
      name: 'Sachini Fernando',
      exam: 'G.C.E. O/L 2025',
      stream: 'Ordinary Level Examination',
      rank: 'All Island 9A Distinction Achiever',
      results: '9A Distinction Passes (Maths A, Science A, English A)',
      zScore: 'Ranked in Island Top 50',
      university: 'Continuing A/L Bio Science with Full Scholarship',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop'
    }
  ];

  const topAchievers = Array.isArray(landingPageConfig?.topAchieversList) && landingPageConfig.topAchieversList.length > 0
    ? landingPageConfig.topAchieversList
    : defaultTopAchievers;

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
              <span className="text-white">Results</span>
            </nav>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
            {config.resultsHeading}
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto leading-relaxed">
            {config.resultsSubtext}
          </p>
        </div>

        <WaveDivider fill="#F0F9FF" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* 2. STATS STRIP (Vibrant Floating Card) */}
      <section className="py-8 sm:py-10 px-6 sm:px-8 bg-sky-50/60">
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl sm:rounded-3xl shadow-xl p-8 sm:p-10 text-white bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 border border-white/20">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="bg-white/15 backdrop-blur-md p-6 rounded-2xl border border-white/25">
                <p className="text-4xl font-black text-amber-300 mb-1">{config.resultsStat1Number}</p>
                <p className="text-xs uppercase tracking-wider font-semibold text-white/90">{config.resultsStat1Label}</p>
              </div>
              <div className="bg-white/15 backdrop-blur-md p-6 rounded-2xl border border-white/25">
                <p className="text-4xl font-black text-amber-300 mb-1">{config.resultsStat2Number}</p>
                <p className="text-xs uppercase tracking-wider font-semibold text-white/90">{config.resultsStat2Label}</p>
              </div>
              <div className="bg-white/15 backdrop-blur-md p-6 rounded-2xl border border-white/25">
                <p className="text-4xl font-black text-amber-300 mb-1">{config.resultsStat3Number}</p>
                <p className="text-xs uppercase tracking-wider font-semibold text-white/90">{config.resultsStat3Label}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TOP ACHIEVERS HALL OF FAME */}
      <section className="py-20 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
            Hall of Fame
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
            Our Top Ranked Scholars
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Honoring the students whose relentless focus and guided preparation secured island-leading university selections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {topAchievers.map((student, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-sky-100 p-6 shadow-md public-card-hover flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  {/* Circular Profile Avatar */}
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full border-2 border-amber-400/80 shadow-xs overflow-hidden bg-sky-50 shrink-0 relative p-0.5">
                    <img
                      src={student.image}
                      alt={student.name}
                      className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="w-full h-full rounded-full bg-sky-600 text-white items-center justify-center font-black text-lg hidden">
                      {(student.name || 'S').charAt(0)}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        {student.exam}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                        <Trophy size={11} />
                        {student.rank}
                      </span>
                    </div>
                    <h3 className="text-lg font-black text-slate-900 truncate">
                      {student.name}
                    </h3>
                    <p className="text-xs font-bold text-sky-700">
                      {student.stream}
                    </p>
                  </div>
                </div>

                <div className="bg-sky-50/60 rounded-xl p-3.5 border border-sky-100 text-xs text-slate-700 font-semibold mb-3">
                  <p className="text-emerald-700 font-bold mb-0.5">{student.results}</p>
                  {student.zScore && <p className="text-slate-500 text-[11px]">{student.zScore}</p>}
                </div>
              </div>

              {student.university && (
                <div className="pt-3 border-t border-sky-100">
                  <span className="text-[11px] text-slate-500 block leading-tight font-medium">
                    🎓 {student.university}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Student Portal Link Banner */}
        <div className="mt-16 bg-gradient-to-r from-sky-600 via-blue-600 to-sky-700 text-white rounded-2xl p-8 sm:p-10 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold mb-2">Are you an enrolled student?</h3>
            <p className="text-sm text-sky-100 max-w-xl">
              Access your personal exam mark sheets, term test breakdowns, and official academic certificates via the student portal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/student/login')}
            className="px-6 py-3.5 rounded-xl bg-white text-sky-700 hover:bg-sky-50 font-extrabold text-sm shadow-md transition-all shrink-0 flex items-center gap-2"
          >
            <span>Student Portal Login</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default ResultsPublicPage;
