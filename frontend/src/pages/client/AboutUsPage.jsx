import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import {
  Users,
  GraduationCap,
  Calendar,
  Award,
  CheckCircle,
  ShieldCheck,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { WaveDivider, GlowDivider } from '../../components/client/SectionDivider';

const AboutUsPage = () => {
  const { instituteName, landingPageConfig } = useSettings();
  const navigate = useNavigate();

  const config = {
    aboutHeading: landingPageConfig?.aboutHeading || 'Welcome to Educo Institute',
    aboutParagraph1: landingPageConfig?.aboutParagraph1 || 'Established as a center of academic excellence in Sri Lanka, Educo Institute has guided thousands of ambitious students towards outstanding success in National and International curricula.',
    aboutParagraph2: landingPageConfig?.aboutParagraph2 || 'We blend traditional disciplined classroom teaching with state-of-the-art digital learning platforms, ensuring every student receives tailored attention, comprehensive study notes, and continuous progress assessment.',
    aboutParagraph3: landingPageConfig?.aboutParagraph3 || 'Our passionate faculty comprises island-ranked educators, authors, and industry specialists committed to transforming student potential into top-tier university admissions and thriving careers.',
    aboutMission: landingPageConfig?.aboutMission || 'To provide equitable, rigorous, and technologically advanced learning experiences that empower students to achieve top national ranks and develop into ethical leaders.',
    aboutVision: landingPageConfig?.aboutVision || 'To be the benchmark center of academic excellence and digital pedagogy in Sri Lanka, fostering curiosity, critical reasoning, and lifelong innovation.',
    statStudents: landingPageConfig?.statStudents || '10,000+',
    statTeachers: landingPageConfig?.statTeachers || '50+',
    statYears: landingPageConfig?.statYears || '15+',
    statPassRate: landingPageConfig?.statPassRate || '98.5%',
  };

  const values = [
    {
      title: 'Academic Discipline & Rigor',
      description: 'Structured weekly syllabi, past paper analysis, and individualized performance monitoring.',
      icon: BookOpen
    },
    {
      title: 'Island Rank Mentorship',
      description: 'Learn directly from educators who have produced top island ranks in Maths, Bio, and Commerce.',
      icon: Award
    },
    {
      title: 'Digital LMS Integration',
      description: '24/7 access to HD video recordings, quiz engines, online notes, and auto-graded assessments.',
      icon: ShieldCheck
    },
    {
      title: 'Individual Attention',
      description: 'Doubt clearing clinics, student guidance counselling, and parent performance review portals.',
      icon: Users
    }
  ];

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
              <span className="text-white">About Us</span>
            </nav>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
            Shaping the Future of Education
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto leading-relaxed">
            Discover the legacy, mission, and passionate team behind {instituteName}’s 15+ years of island-wide academic excellence.
          </p>
        </div>

        <WaveDivider fill="#F0F9FF" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* 2. STATS STRIP (Vibrant Floating Card) */}
      <section className="py-8 sm:py-10 px-6 sm:px-8 bg-sky-50/60">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl sm:rounded-3xl shadow-xl p-8 sm:p-10 text-white bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 border border-white/20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20">
              <div className="pt-4 md:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">{config.statStudents}</p>
                <p className="text-xs uppercase tracking-wider text-sky-100 mt-1 font-semibold">Active Students</p>
              </div>
              <div className="pt-4 md:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">{config.statTeachers}</p>
                <p className="text-xs uppercase tracking-wider text-sky-100 mt-1 font-semibold">Expert Teachers</p>
              </div>
              <div className="pt-4 md:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">{config.statYears}</p>
                <p className="text-xs uppercase tracking-wider text-sky-100 mt-1 font-semibold">Years of Excellence</p>
              </div>
              <div className="pt-4 md:pt-0">
                <p className="text-3xl sm:text-4xl font-extrabold text-white">{config.statPassRate}</p>
                <p className="text-xs uppercase tracking-wider text-sky-100 mt-1 font-semibold">Exam Pass Rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE STORY / MISSION */}
      <section className="py-20 px-6 sm:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
              Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-6 leading-tight tracking-tight">
              {config.aboutHeading}
            </h2>
            <div className="space-y-4 text-[15px] sm:text-[16px] text-slate-600 leading-relaxed">
              <p>{config.aboutParagraph1}</p>
              <p>{config.aboutParagraph2}</p>
              <p>{config.aboutParagraph3}</p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                type="button"
                onClick={() => navigate('/subjects')}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-sm shadow-md shadow-sky-500/20 transition-all flex items-center justify-center gap-2"
              >
                <span>Explore Subjects</span>
                <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-6 py-3.5 rounded-xl bg-white border border-sky-200 text-slate-800 font-bold text-sm hover:bg-sky-50 transition-all flex items-center justify-center shadow-xs"
              >
                Contact Admissions
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-sky-100 public-card-hover">
              <img
                src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1200&auto=format&fit=crop"
                alt={`${instituteName} Institute`}
                className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 MISSION & VISION */}
      <section className="py-8 px-6 sm:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-white to-sky-50/70 border border-sky-100 rounded-2xl p-7 shadow-sm public-card-hover">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">🎯</span>
              <div>
                <h3 className="font-extrabold text-xl text-slate-900">Our Mission</h3>
                <p className="text-xs text-sky-600 font-semibold uppercase tracking-wider">Purpose & Dedication</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              {config.aboutMission}
            </p>
          </div>

          <div className="bg-gradient-to-br from-white to-blue-50/60 border border-blue-100 rounded-2xl p-7 shadow-sm public-card-hover">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">🔭</span>
              <div>
                <h3 className="font-extrabold text-xl text-slate-900">Our Vision</h3>
                <p className="text-xs text-blue-600 font-semibold uppercase tracking-wider">Future & Horizon</p>
              </div>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              {config.aboutVision}
            </p>
          </div>
        </div>
      </section>

      {/* Glowing Division */}
      <GlowDivider />

      {/* 4. PILLARS / VALUES GRID */}
      <section className="py-20 px-6 sm:px-8 bg-gradient-to-b from-white via-sky-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
              Our Foundation
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
              Why Students Excel at {instituteName}
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              A holistic educational methodology designed to cultivate critical thinking, discipline, and top performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white border border-sky-100 rounded-2xl p-7 shadow-sm public-card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mb-5 shadow-xs">
                      <IconComp size={22} />
                    </div>
                    <h3 className="font-extrabold text-lg text-slate-900 mb-2">{val.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                    <CheckCircle size={14} />
                    <span>Proven Benchmark</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
