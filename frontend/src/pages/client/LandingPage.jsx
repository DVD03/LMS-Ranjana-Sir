import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import {
  BookOpen,
  GraduationCap,
  Users,
  Award,
  Calendar,
  Clock,
  ArrowRight,
  Star,
  CheckCircle,
  Sparkles
} from 'lucide-react';
import { WaveDivider, GlowDivider } from '../../components/client/SectionDivider';

const LandingPage = () => {
  const { instituteName, landingPageConfig } = useSettings();
  const navigate = useNavigate();

  // Merged configuration with customizable defaults
  const config = {
    phone: landingPageConfig?.phone || '+94 11 234 5678',
    email: landingPageConfig?.email || 'info@educoinstitute.lk',
    address: landingPageConfig?.address || 'No. 45, Peradeniya Road, Kandy, Sri Lanka',
    heroHeadline: landingPageConfig?.heroHeadline || 'Empowering Future Leaders with Knowledge & Excellence',
    heroSubtext: landingPageConfig?.heroSubtext || 'Join Sri Lanka’s premier educational institute offering premier O/L & A/L tuition, career guidance, and interactive digital learning.',
    heroBgImage: landingPageConfig?.heroBgImage || 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1920&auto=format&fit=crop',
    aboutHeading: landingPageConfig?.aboutHeading || 'Welcome to Educo Institute',
    aboutParagraph1: landingPageConfig?.aboutParagraph1 || 'Established as a center of academic excellence in Sri Lanka, Educo Institute has guided thousands of ambitious students towards outstanding success in National and International curricula.',
    aboutParagraph2: landingPageConfig?.aboutParagraph2 || 'We blend traditional disciplined classroom teaching with state-of-the-art digital learning platforms, ensuring every student receives tailored attention, comprehensive study notes, and continuous progress assessment.',
    aboutParagraph3: landingPageConfig?.aboutParagraph3 || 'Our passionate faculty comprises island-ranked educators, authors, and industry specialists committed to transforming student potential into top-tier university admissions and thriving careers.',
    statStudents: landingPageConfig?.statStudents || '10,000+',
    statTeachers: landingPageConfig?.statTeachers || '50+',
    statYears: landingPageConfig?.statYears || '15+',
    statPassRate: landingPageConfig?.statPassRate || '98.5%',
    resultsHeading: landingPageConfig?.resultsHeading || 'Celebrating Island & District Best Ranks',
    resultsSubtext: landingPageConfig?.resultsSubtext || 'In the latest G.C.E. Advanced Level & Ordinary Level examinations, Educo Institute students achieved over 450+ 3A Passes and numerous top-tier university selections.',
    resultsStat1Number: landingPageConfig?.resultsStat1Number || '#1',
    resultsStat1Label: landingPageConfig?.resultsStat1Label || 'District Rank - Maths',
    resultsStat2Number: landingPageConfig?.resultsStat2Number || '#4',
    resultsStat2Label: landingPageConfig?.resultsStat2Label || 'Island Rank - Bio',
    resultsStat3Number: landingPageConfig?.resultsStat3Number || '89%',
    resultsStat3Label: landingPageConfig?.resultsStat3Label || 'A & B Grade Percentage',
  };

  const subjects = Array.isArray(landingPageConfig?.subjectsList) && landingPageConfig.subjectsList.length > 0
    ? landingPageConfig.subjectsList
    : [
        {
          id: 1,
          title: 'English Language & Literature',
          grade: 'Grade 10 - 11 & A/L',
          image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?q=80&w=800&auto=format&fit=crop',
          lessons: '24 Lessons',
          hours: '48 Hours',
          price: 'LKR 3,500 / month',
          description: 'Master spoken, written grammar, essay composition, and literary analysis with interactive paper discussions.'
        },
        {
          id: 2,
          title: 'Science & Biology',
          grade: 'Grade 10 - 11 & A/L',
          image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=800&auto=format&fit=crop',
          lessons: '32 Lessons',
          hours: '64 Hours',
          price: 'LKR 4,000 / month',
          description: 'In-depth conceptual understanding of physics, chemistry, and biological systems with practical video walkthroughs.'
        },
        {
          id: 3,
          title: 'Mathematics & Applied Maths',
          grade: 'Grade 10 - 11 & Combined Maths',
          image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop',
          lessons: '28 Lessons',
          hours: '56 Hours',
          price: 'LKR 4,200 / month',
          description: 'Step-by-step problem solving, past paper breakdowns, and speed calculation techniques for high exam ranks.'
        }
      ];

  const teachers = Array.isArray(landingPageConfig?.teachersList) && landingPageConfig.teachersList.length > 0
    ? landingPageConfig.teachersList
    : [
        {
          name: 'Dr. Rohan Jayasinghe',
          subject: 'Combined Mathematics',
          qualifications: 'B.Sc (Hons), Ph.D (UOC), 18+ Years Teaching',
          image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'Prof. Anoma Wickramasinghe',
          subject: 'Physics & Chemistry',
          qualifications: 'M.Sc (Physics), Senior Teacher, Syllabus Consultant',
          image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'Mr. Kanishka Perera',
          subject: 'English Language & General English',
          qualifications: 'BA (English), Cambridge CELTA Certified',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop'
        },
        {
          name: 'Mrs. Devika Senaratne',
          subject: 'Biology & Life Sciences',
          qualifications: 'B.Sc (Bio), Former Chief Examiner, 14+ Years',
          image: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=600&auto=format&fit=crop'
        }
      ];

  const newsAndEvents = Array.isArray(landingPageConfig?.newsList) && landingPageConfig.newsList.length > 0
    ? landingPageConfig.newsList
    : [
        {
          id: 1,
          tag: 'Academic Alert',
          date: 'October 15, 2026',
          title: '2026 O/L & A/L Revision Seminars & Model Paper Series Announced',
          snippet: 'Intensive mock exam discussions and targeted question spot analyses to help candidates achieve distinction (A) grades.',
          image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop'
        },
        {
          id: 2,
          tag: 'Institute Event',
          date: 'November 02, 2026',
          title: 'Annual Academic Excellence & Scholarship Award Ceremony',
          snippet: 'Honoring top district achievers with higher education grants, gold medals, and recognition for their hard work.',
          image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=800&auto=format&fit=crop'
        },
        {
          id: 3,
          tag: 'New Program',
          date: 'December 01, 2026',
          title: 'Launch of Hybrid Interactive Smart Classrooms & Recorded LMS Portal',
          snippet: 'Students can now seamlessly attend live stream classes and rewatch HD recordings on-demand anytime from home.',
          image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop'
        }
      ];

  const galleryList = Array.isArray(landingPageConfig?.galleryList) && landingPageConfig.galleryList.length > 0
    ? landingPageConfig.galleryList
    : [
        { id: 1, title: 'Institute 1', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop' },
        { id: 2, title: 'Institute 2', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600&auto=format&fit=crop' },
        { id: 3, title: 'Institute 3', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop' },
        { id: 4, title: 'Institute 4', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop' }
      ];

  const testimonials = Array.isArray(landingPageConfig?.testimonialsList) && landingPageConfig.testimonialsList.length > 0
    ? landingPageConfig.testimonialsList
    : [
        {
          name: 'Kavindu Senarathne',
          role: 'Engineering Student, University of Moratuwa (Island 5th)',
          feedback: 'The structured syllabus coverage and revision model papers helped me conquer tough Combined Maths questions with high speed.',
          stars: 5
        },
        {
          name: 'Dinithi Jayawardena',
          role: 'Medical Faculty, University of Colombo (District 2nd)',
          feedback: 'Educo Institute’s biology masterclasses and clear practical explanations gave me immense confidence for my A/L exams.',
          stars: 5
        },
        {
          name: 'Tharindu Wickramasinghe',
          role: 'Faculty of Management, University of Sri Jayewardenepura',
          feedback: 'The dedicated teachers and LMS recordings meant I never missed any concept even when traveling for competitions.',
          stars: 5
        }
      ];

  return (
    <div className="bg-transparent font-sans">
      {/* 1. HERO SECTION (Uplifting Sky-Blue & Royal-Blue Overlay) */}
      <section
        id="home"
        className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
        style={{ backgroundImage: `url(${config.heroBgImage})` }}
      >
        {/* Vibrant Sky-Blue Gradient Overlay */}
        <div
          className="hero-banner-overlay absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.88) 0%, rgba(14, 165, 233, 0.80) 45%, rgba(3, 105, 161, 0.92) 100%)'
          }}
        />

        {/* Ambient subtle glowing orbs */}
        <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-sky-300/20 blur-3xl pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center text-white flex flex-col items-center">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.18] mb-6 drop-shadow-sm">
            {config.heroHeadline}
          </h1>

          <p className="text-base sm:text-xl text-sky-50 font-normal leading-relaxed max-w-2xl mb-10 drop-shadow-xs">
            {config.heroSubtext}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => navigate('/student/register')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-sky-700 hover:bg-sky-50 font-extrabold text-base shadow-xl shadow-sky-900/20 hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <span>Enroll Now</span>
              <ArrowRight size={18} />
            </button>
            <button
              type="button"
              onClick={() => navigate('/student/login')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/40 backdrop-blur-md font-bold text-base transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <GraduationCap size={18} />
              <span>Student Login</span>
            </button>
          </div>
        </div>

        {/* Wave Divider to Welcome Section */}
        <WaveDivider fill="#FFFFFF" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* 2. WELCOME / ABOUT SECTION */}
      <section id="about" className="py-20 px-6 sm:px-8 bg-white relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
            Discover Our Heritage
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
            {config.aboutHeading}
          </h2>
          {/* Animated dynamic theme underline */}
          <div className="w-20 h-1.5 rounded-full mx-auto mb-8 bg-gradient-to-r from-sky-400 via-sky-600 to-blue-600" />

          <div className="space-y-5 text-[15px] sm:text-[17px] text-slate-600 leading-relaxed text-justify sm:text-center">
            <p>{config.aboutParagraph1}</p>
            <p>{config.aboutParagraph2}</p>
            <p>{config.aboutParagraph3}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-sky-50/60 border border-sky-100 shadow-sm public-card-hover">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mb-4 shadow-xs">
                <BookOpen size={22} />
              </div>
              <h4 className="font-extrabold text-slate-900 text-base mb-1.5">Tailored Syllabus</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">Systematic course outlines aligned with Sri Lankan national examinations.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-sky-50/60 border border-sky-100 shadow-sm public-card-hover">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mb-4 shadow-xs">
                <Clock size={22} />
              </div>
              <h4 className="font-extrabold text-slate-900 text-base mb-1.5">Recorded Archive</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">On-demand video recordings of missed classes with HD clarity.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-white to-sky-50/60 border border-sky-100 shadow-sm public-card-hover">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mb-4 shadow-xs">
                <Award size={22} />
              </div>
              <h4 className="font-extrabold text-slate-900 text-base mb-1.5">Island Rank Legacy</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">Consistent track record producing island top 100 ranks year after year.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STATS STRIP (Vibrant Sky-Blue Banner) */}
      <section className="bg-gradient-to-r from-sky-600 via-sky-500 to-blue-600 py-14 px-6 sm:px-8 text-white relative shadow-inner overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/20 relative z-10">
          <div className="pt-4 md:pt-0">
            <div className="w-12 h-12 mx-auto rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 text-white">
              <Users size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{config.statStudents}</p>
            <p className="text-xs sm:text-sm font-semibold text-sky-100 uppercase tracking-wider mt-1">Students Enrolled</p>
          </div>
          <div className="pt-4 md:pt-0">
            <div className="w-12 h-12 mx-auto rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 text-white">
              <GraduationCap size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{config.statTeachers}</p>
            <p className="text-xs sm:text-sm font-semibold text-sky-100 uppercase tracking-wider mt-1">Expert Teachers</p>
          </div>
          <div className="pt-4 md:pt-0">
            <div className="w-12 h-12 mx-auto rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 text-white">
              <Calendar size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{config.statYears}</p>
            <p className="text-xs sm:text-sm font-semibold text-sky-100 uppercase tracking-wider mt-1">Years of Excellence</p>
          </div>
          <div className="pt-4 md:pt-0">
            <div className="w-12 h-12 mx-auto rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-3 text-white">
              <Award size={24} />
            </div>
            <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{config.statPassRate}</p>
            <p className="text-xs sm:text-sm font-semibold text-sky-100 uppercase tracking-wider mt-1">Exam Pass Rate</p>
          </div>
        </div>
      </section>

      {/* 4. OUR SUBJECTS */}
      <section id="subjects" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
            Curriculum
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
            Our Core Subjects
          </h2>
          <div className="w-16 h-1.5 rounded-full mx-auto mb-4 bg-gradient-to-r from-sky-400 to-blue-600" />
          <p className="text-[15px] text-slate-600">
            Comprehensive subject modules taught by Sri Lanka’s top-tier teachers with weekly revision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {subjects.map((sub) => (
            <div
              key={sub.id}
              className="bg-white rounded-2xl border border-sky-100 overflow-hidden shadow-md public-card-hover flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden bg-sky-50">
                <img
                  src={sub.image}
                  alt={sub.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 bg-sky-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {sub.grade}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2 transition-colors">
                    {sub.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {sub.description}
                  </p>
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
                    <span className="text-xs text-slate-500 font-medium">Monthly Fee</span>
                    <span className="text-base font-extrabold text-sky-700">
                      {sub.price}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/student/register')}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-bold text-sm shadow-md shadow-sky-500/20 transition-all text-center"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Animated Division Line */}
      <GlowDivider />

      {/* 5. TEACHERS / FACULTY */}
      <section id="teachers" className="py-20 px-6 sm:px-8 bg-gradient-to-b from-white via-sky-50/30 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
              Faculty
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
              Distinguished Instructors
            </h2>
            <div className="w-16 h-1.5 rounded-full mx-auto mb-4 bg-gradient-to-r from-sky-400 to-blue-600" />
            <p className="text-[15px] text-slate-600">
              Learn from Sri Lanka’s most renowned subject leaders with decades of proven exam mentoring.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachers.map((teacher, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-sky-100 overflow-hidden shadow-md public-card-hover text-center flex flex-col group"
              >
                <div className="h-60 overflow-hidden bg-sky-50 relative">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-base mb-1">
                      {teacher.name}
                    </h4>
                    <span className="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mb-2 bg-sky-100 text-sky-700">
                      {teacher.subject}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-snug">
                    {teacher.qualifications}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESULTS / ACHIEVEMENTS BANNER */}
      <section
        id="results"
        className="py-16 px-6 sm:px-8 bg-gradient-to-r from-sky-600 via-blue-600 to-sky-700 text-white relative shadow-inner overflow-hidden"
      >
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 tracking-tight">
            {config.resultsHeading}
          </h2>
          <p className="text-sky-100 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed mb-8">
            {config.resultsSubtext}
          </p>
          <div className="inline-flex flex-wrap justify-center gap-4">
            <div className="bg-white/15 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 shadow-md">
              <p className="text-3xl font-black text-amber-300">{config.resultsStat1Number}</p>
              <p className="text-xs uppercase font-semibold text-white/90 tracking-wider mt-1">{config.resultsStat1Label}</p>
            </div>
            <div className="bg-white/15 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 shadow-md">
              <p className="text-3xl font-black text-amber-300">{config.resultsStat2Number}</p>
              <p className="text-xs uppercase font-semibold text-white/90 tracking-wider mt-1">{config.resultsStat2Label}</p>
            </div>
            <div className="bg-white/15 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 shadow-md">
              <p className="text-3xl font-black text-amber-300">{config.resultsStat3Number}</p>
              <p className="text-xs uppercase font-semibold text-white/90 tracking-wider mt-1">{config.resultsStat3Label}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. NEWS & EVENTS */}
      <section id="news" className="py-20 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
            Announcements
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
            Latest News & Events
          </h2>
          <div className="w-16 h-1.5 rounded-full mx-auto mb-4 bg-gradient-to-r from-sky-400 to-blue-600" />
          <p className="text-[15px] text-slate-600">
            Stay updated with seminar timetables, prize distributions, and academic notices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsAndEvents.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-sky-100 overflow-hidden shadow-md public-card-hover flex flex-col group"
            >
              <div className="h-48 overflow-hidden bg-sky-50 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-sky-600/90 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  {item.tag}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mb-2">
                    <Calendar size={13} className="text-sky-600" />
                    {item.date}
                  </span>
                  <h3 className="font-extrabold text-base sm:text-lg text-slate-900 mb-2 leading-snug transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {item.snippet}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/news')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-600 group-hover:text-sky-800 transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Animated Division Line */}
      <GlowDivider />

      {/* 8. GALLERY PREVIEW SECTION */}
      <section id="gallery" className="py-16 px-6 sm:px-8 bg-gradient-to-b from-white via-sky-50/40 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
              Institute Life
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
              Institute & Student Gallery
            </h2>
            <div className="w-16 h-1.5 rounded-full mx-auto bg-gradient-to-r from-sky-400 to-blue-600" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryList.map((item, idx) => (
              <div key={idx} className="h-44 sm:h-52 rounded-2xl overflow-hidden border border-sky-100 shadow-sm public-card-hover">
                <img
                  src={item.image}
                  alt={item.title || `Institute ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="py-20 px-6 sm:px-8 bg-white border-t border-sky-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
              Testimonials
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
              Words From Our High Achievers
            </h2>
            <div className="w-16 h-1.5 rounded-full mx-auto mb-4 bg-gradient-to-r from-sky-400 to-blue-600" />
            <p className="text-[15px] text-slate-600">
              Real feedback from students who transformed their educational journey with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-sky-50/50 rounded-2xl border border-sky-100 p-6 shadow-md public-card-hover flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(t.stars)].map((_, sIdx) => (
                      <Star key={sIdx} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed mb-6">
                    "{t.feedback}"
                  </p>
                </div>
                <div className="pt-4 border-t border-sky-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full font-bold flex items-center justify-center shrink-0 bg-sky-100 text-sky-700">
                    {t.name[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-slate-900">{t.name}</h5>
                    <p className="text-[11px] text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
