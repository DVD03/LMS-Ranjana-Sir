import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { WaveDivider } from '../../components/client/SectionDivider';

const ContactPublicPage = () => {
  const { instituteName, landingPageConfig } = useSettings();

  const config = {
    phone: landingPageConfig?.phone || '+94 11 234 5678',
    email: landingPageConfig?.email || 'info@educoinstitute.lk',
    address: landingPageConfig?.address || 'No. 45, Peradeniya Road, Kandy, Sri Lanka',
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all required fields.');
      return;
    }
    setSubmitted(true);
  };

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
              <span className="text-white">Contact Us</span>
            </nav>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 drop-shadow-sm">
            Get in Touch With Admissions
          </h1>
          <p className="text-base sm:text-lg text-sky-100 max-w-2xl mx-auto leading-relaxed">
            Have questions regarding O/L or A/L subject schedules, tuition payments, or digital LMS registration? We are here to help.
          </p>
        </div>

        <WaveDivider fill="#F0F9FF" className="absolute bottom-0 inset-x-0 z-20" />
      </section>

      {/* 2. CONTACT CARDS & FORM SECTION */}
      <section className="py-20 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Direct Info Cards */}
          <div className="space-y-6">
            <div>
              <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-100">
                Direct Channels
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
                Our Institute Office
              </h2>
            </div>

            {/* Phone Card */}
            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-md public-card-hover flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 shadow-xs">
                <Phone size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-base mb-1">Admissions Hotline</h4>
                <a
                  href={`tel:${config.phone.replace(/\s+/g, '')}`}
                  className="text-sm font-bold text-sky-700 hover:underline block"
                >
                  {config.phone}
                </a>
                <span className="text-xs text-slate-500 mt-1 block">Mon - Sun: 7:30 AM – 7:00 PM</span>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-md public-card-hover flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 shadow-xs">
                <Mail size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-base mb-1">Official Email</h4>
                <a
                  href={`mailto:${config.email}`}
                  className="text-sm font-bold text-sky-700 hover:underline block"
                >
                  {config.email}
                </a>
                <span className="text-xs text-slate-500 mt-1 block">Replies within 2 hours</span>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white p-6 rounded-2xl border border-sky-100 shadow-md public-card-hover flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 shadow-xs">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-900 text-base mb-1">Institute Location</h4>
                <p className="text-sm text-slate-600 leading-snug">
                  {config.address}
                </p>
                <span className="text-xs text-emerald-600 font-semibold mt-2 block">
                  ✓ Ample Student Parking Available
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl border border-sky-100 p-8 sm:p-10 shadow-lg">
            {submitted ? (
              <div className="text-center py-12 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">Message Sent Successfully!</h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mb-6">
                  Thank you for reaching out to {instituteName}. An academic counsellor will contact you via phone or email shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-sky-600 text-white font-bold text-sm shadow-md hover:bg-sky-700 transition-all"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare size={18} className="text-sky-600" />
                  <span className="text-xs font-bold text-sky-700 uppercase tracking-wider">Online Inquiry</span>
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-6">
                  Send Us a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Student / Parent Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Kasun Silva"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-sky-50/50 hover:bg-white focus:bg-white rounded-xl border border-sky-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. kasun@example.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-sky-50/50 hover:bg-white focus:bg-white rounded-xl border border-sky-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Mobile / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +94 77 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-sky-50/50 hover:bg-white focus:bg-white rounded-xl border border-sky-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-sky-50/50 hover:bg-white focus:bg-white rounded-xl border border-sky-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 transition-all"
                    >
                      <option value="General Inquiry">General Admissions</option>
                      <option value="A/L Science & Maths">A/L Science & Combined Maths</option>
                      <option value="A/L Commerce & Arts">A/L Commerce & Arts</option>
                      <option value="O/L Subject Packages">O/L All Subjects</option>
                      <option value="Online LMS Support">Online LMS / Video Playback</option>
                      <option value="Fee Settlement">Tuition Fees & Cards</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Your Message / Question <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about the grade, subject, or questions you have..."
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-sky-50/50 hover:bg-white focus:bg-white rounded-xl border border-sky-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-200 focus:border-sky-500 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-sm shadow-md shadow-sky-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={16} />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPublicPage;
