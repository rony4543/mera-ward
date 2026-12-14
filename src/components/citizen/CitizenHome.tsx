'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { Badge } from '@/components/ui/badge';
import {
  ChevronRight,
  PhoneCall,
  Building2,
  CheckCircle2,
  BadgeCheck,
  ShieldAlert,
  ArrowRight,
  Clock,
  Sparkles,
} from 'lucide-react';
import Image from 'next/image';

export const CitizenHome: React.FC = () => {
  const {
    setCitizenView,
    stats,
    project,
    complaints,
    setActiveComplaintId,
    setIsAdminAuthModalOpen,
  } = useWard();

  const activeTicket = complaints[0];

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-background antialiased font-sans select-none">
      {/* Top Header - Responsive across Mobile and Computer */}
      <div className="bg-surface border-b border-solid border-border shadow-xs sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <div className="text-xs sm:text-sm leading-5 text-muted font-medium flex items-center gap-1.5">
                <span>मेरा वार्ड · वार्ड 14</span>
                <span className="inline-block w-1 h-1 rounded-full bg-border" />
                <span className="text-primary font-semibold">फलोदी, राजस्थान</span>
              </div>
              <div className="text-xl sm:text-2xl md:text-3xl leading-tight tracking-tight font-bold text-black flex items-center gap-2">
                <span>नमस्ते, महेश जी</span>

                {/* THE BLUE TICK (Clickable Admin Password Gateway) */}
                <button
                  type="button"
                  onClick={() => setIsAdminAuthModalOpen(true)}
                  className="group relative inline-flex items-center justify-center p-0.5 text-blue-600 hover:text-blue-700 transition-transform hover:scale-110 active:scale-95 focus:outline-none"
                  title="एडमिन पासवर्ड मैनेजर एवं केंद्र खोलें"
                  aria-label="एडमिन प्रमाणीकरण"
                >
                  <BadgeCheck className="w-6 h-6 sm:w-7 sm:h-7 fill-blue-600 text-white drop-shadow-sm transition-all group-hover:brightness-110" />
                  <span className="hidden sm:inline-flex absolute -bottom-7 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    एडमिन सेंटर खोलें
                  </span>
                </button>
              </div>
            </div>

            {/* User Profile Avatar with Blue Tick indicator */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsAdminAuthModalOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold transition-colors"
                title="प्रशासनिक केंद्र हेतु पासवर्ड दर्ज करें"
              >
                <BadgeCheck className="w-4 h-4 fill-blue-600 text-white" />
                <span>एडमिन एक्सेस</span>
              </button>

              <div className="relative">
                <div className="flex items-center justify-center rounded-pill shrink-0 bg-primary size-[40px] sm:size-[46px] text-surface font-numeric font-bold shadow-xs">
                  MK
                </div>
                {/* Micro blue tick on avatar */}
                <div
                  onClick={() => setIsAdminAuthModalOpen(true)}
                  className="absolute -bottom-1 -right-1 bg-blue-600 text-white rounded-full p-0.5 border-2 border-surface cursor-pointer shadow-xs"
                  title="एडमिन पासवर्ड"
                >
                  <CheckCircle2 className="w-3 h-3 fill-blue-600 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Subheader Badges */}
          <div className="flex items-center justify-between flex-wrap gap-2 pt-1">
            <div className="flex items-center gap-2">
              <Badge variant="primary-soft" className="gap-1 font-semibold text-xs sm:text-[13px] py-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                सत्यापित निवासी
              </Badge>
              <span className="text-xs sm:text-[13px] text-muted hidden sm:inline">
                नागरिक खाता संख्या: MW-RES-1402
              </span>
            </div>

            {/* Mobile Admin Link Hint */}
            <button
              type="button"
              onClick={() => setIsAdminAuthModalOpen(true)}
              className="sm:hidden text-xs text-blue-600 font-semibold flex items-center gap-1 hover:underline"
            >
              <span>प्रशासनिक केंद्र पासवर्ड</span>
              <BadgeCheck className="w-3.5 h-3.5 fill-blue-600 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container - Fluid & Responsive on Computer & Mobile */}
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-7 flex flex-col gap-6">
        {/* Top Responsive Grid: Hero Banner + Notice Bulletin */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          {/* Hero CTA Card */}
          <div
            onClick={() => setCitizenView('submit')}
            className="md:col-span-7 flex flex-col justify-between p-5 sm:p-7 rounded-2xl bg-gradient-to-br from-primary via-[#1D5E4B] to-[#124234] text-surface cursor-pointer hover:shadow-xl transition-all shadow-md group relative overflow-hidden"
          >
            {/* Background civic watermark graphic */}
            <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 rounded-full bg-white/5 pointer-events-none" />

            <div className="flex flex-col gap-2 relative z-10">
              <div className="text-xs sm:text-sm leading-5 text-[#D8E8E1] font-medium tracking-wide uppercase">
                पानी · सड़क · सफाई · बिजली · नाली
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-surface leading-snug">
                वार्ड में कोई समस्या दिखी?
                <br className="hidden sm:inline" /> सीधे संबंधित टीम तक पहुँचाएँ
              </h2>
              <p className="text-xs sm:text-sm text-[#D8E8E1]/80 mt-1 max-w-lg">
                फोटो खींचें, लोकेशन चुनें और 2 मिनट में अपनी शिकायत दर्ज करें। संबंधित वार्ड अधिकारी द्वारा त्वरित निस्तारण किया जाएगा।
              </p>
            </div>

            <div className="mt-5 sm:mt-6 pt-3 flex items-center justify-between border-t border-white/15 relative z-10">
              <button
                type="button"
                className="h-[46px] sm:h-[50px] px-6 flex items-center justify-center rounded-xl bg-surface text-primary font-bold text-sm sm:text-base transition-transform group-hover:translate-x-1 shadow-sm"
              >
                समस्या दर्ज करें →
              </button>
              <span className="text-xs text-[#D8E8E1] hidden sm:inline">
                औसत प्रतिक्रिया समय: 24 घंटे
              </span>
            </div>
          </div>

          {/* Today's Notice Bulletin Card */}
          <div className="md:col-span-5 flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-[#FFF9EE] border border-solid border-[#EAD9B8] shadow-xs">
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-warning animate-pulse" />
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#6E4807]">
                    आज की आवश्यक सूचना
                  </span>
                </div>
                <span className="text-[11px] font-numeric text-muted">
                  5 नवम्बर 2026
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-[#453621] leading-snug">
                जल आपूर्ति प्रभावित रहने की सूचना
              </h3>

              <p className="text-xs sm:text-sm leading-relaxed text-[#5F5647]">
                मुख्य बाजार में जल लाइन मरम्मत के कारण शाम 4:00 से 6:00 बजे तक जलापूर्ति प्रभावित रहेगी। कृपया आवश्यकतानुसार पानी सुरक्षित रखें।
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#EAD9B8]/80 flex items-center justify-between text-xs text-[#6E4807]">
              <span>स्रोत: PHED / वार्ड 14 कार्यालय</span>
              <button
                type="button"
                onClick={() => setCitizenView('services')}
                className="font-bold underline hover:text-black"
              >
                सभी सूचनाएँ →
              </button>
            </div>
          </div>
        </div>

        {/* Complaints Summary & Quick Metrics */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h3 className="text-lg sm:text-xl font-bold text-black flex items-center gap-2">
              <span>मेरी शिकायतें व स्थिति</span>
              <span className="text-xs text-muted font-normal">
                (महेश जी के पंजीकृत आवेदन)
              </span>
            </h3>
            <button
              type="button"
              onClick={() => {
                if (activeTicket) setActiveComplaintId(activeTicket.id);
                setCitizenView('tracking');
              }}
              className="text-xs sm:text-sm font-bold leading-[18px] text-primary hover:underline flex items-center gap-1"
            >
              सभी ट्रैक करें
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div
              onClick={() => {
                if (activeTicket) setActiveComplaintId(activeTicket.id);
                setCitizenView('tracking');
              }}
              className="p-4 sm:p-5 rounded-xl bg-surface border border-solid border-border cursor-pointer hover:border-primary/50 transition-all shadow-xs group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-muted">सक्रिय शिकायतें</span>
                <Clock className="w-4 h-4 text-warning" />
              </div>
              <div className="text-2xl sm:text-3xl font-numeric font-bold leading-tight text-black mt-1">
                {stats.active}
              </div>
              <div className="text-[11px] sm:text-xs text-primary font-semibold mt-1 group-hover:underline">
                विवरण देखें →
              </div>
            </div>

            <div
              onClick={() => {
                if (activeTicket) setActiveComplaintId(activeTicket.id);
                setCitizenView('tracking');
              }}
              className="p-4 sm:p-5 rounded-xl bg-surface border border-solid border-border cursor-pointer hover:border-primary/50 transition-all shadow-xs group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-muted">समाधान हुआ</span>
                <CheckCircle2 className="w-4 h-4 text-primary" />
              </div>
              <div className="text-2xl sm:text-3xl font-numeric font-bold leading-tight text-black mt-1">
                {stats.resolved > 0 ? stats.resolved : 5}
              </div>
              <div className="text-[11px] sm:text-xs text-muted mt-1">
                संतुष्टि रेटिंग दर्ज करें
              </div>
            </div>

            <div
              onClick={() => setCitizenView('services')}
              className="p-4 sm:p-5 rounded-xl bg-surface border border-solid border-border cursor-pointer hover:border-primary/50 transition-all shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-muted">जरूरी नंबर</span>
                <PhoneCall className="w-4 h-4 text-primary" />
              </div>
              <div className="text-base sm:text-lg font-bold text-black mt-2">
                4 आपातकालीन
              </div>
              <div className="text-[11px] sm:text-xs text-primary font-medium mt-1">
                हेल्पलाइन डायरेक्टरी →
              </div>
            </div>

            <div
              onClick={() => setCitizenView('services')}
              className="p-4 sm:p-5 rounded-xl bg-surface border border-solid border-border cursor-pointer hover:border-primary/50 transition-all shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-medium text-muted">सरकारी स्थान</span>
                <Building2 className="w-4 h-4 text-primary" />
              </div>
              <div className="text-base sm:text-lg font-bold text-black mt-2">
                5 स्थानीय केंद्र
              </div>
              <div className="text-[11px] sm:text-xs text-primary font-medium mt-1">
                मानचित्र व समय →
              </div>
            </div>
          </div>
        </div>

        {/* Ongoing Development Projects */}
        <div className="flex flex-col gap-3.5 mt-1">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg sm:text-xl font-bold leading-tight text-black">
                वार्ड में चल रहे विकास कार्य
              </h3>
              <p className="text-xs text-muted hidden sm:block">
                नगर पालिका बजट से स्वीकृत स्थानीय निर्माण परियोजनाओं की वास्तविक स्थिति
              </p>
            </div>
            <Badge variant="primary-soft" className="text-xs">
              पारदर्शिता पोर्टल
            </Badge>
          </div>

          <div
            onClick={() => setCitizenView('services')}
            className="flex flex-col sm:flex-row p-4 sm:p-5 rounded-2xl gap-4 sm:gap-6 bg-surface border border-solid border-border cursor-pointer hover:border-primary/40 hover:shadow-md transition-all shadow-xs"
          >
            <div
              className="w-full sm:w-[220px] h-[140px] sm:h-[130px] rounded-xl shrink-0 bg-cover bg-center border border-border"
              style={{
                backgroundImage: `url(${project.imageUrl})`,
              }}
            />

            <div className="flex flex-col grow justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-numeric font-bold text-muted">
                    {project.id} · {project.location}
                  </span>
                  <Badge variant="warning" className="text-xs font-numeric">
                    {project.progress}% पूर्ण
                  </Badge>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-black leading-snug">
                  {project.title}
                </h4>
                <div className="text-xs text-muted">
                  कार्यकारी एजेंसी: {project.team} · प्रतिनिधि तस्वीर
                </div>
              </div>

              {/* Progress bar */}
              <div className="flex flex-col gap-1.5">
                <div className="h-2 rounded-full shrink-0 bg-primary-soft overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-700"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>स्वीकृत बजट: {project.approvedBudget}</span>
                  <span className="font-semibold text-black">
                    लक्ष्य तिथि: {project.targetDate}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
