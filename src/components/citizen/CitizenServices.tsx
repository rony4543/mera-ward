'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { EMERGENCY_CONTACTS } from '@/data/mock-data';
import { PhoneCall, Building2, AlertTriangle, ArrowLeft, ExternalLink, BadgeCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const CitizenServices: React.FC = () => {
  const { setCitizenView, facilities, setCurrentPortal, setAdminView, setIsAdminAuthModalOpen } = useWard();

  return (
    <div className="flex flex-col min-h-screen pb-28 bg-background antialiased font-sans select-none">
      {/* Header */}
      <div className="bg-surface border-b border-solid border-border shadow-xs sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCitizenView('home')}
              className="flex items-center justify-center rounded-sm shrink-0 border border-solid border-border size-[40px] text-black hover:bg-[#F4F6F4]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex flex-col gap-0.5">
              <div className="text-xl sm:text-2xl font-bold text-black leading-tight">
                नागरिक सेवाएँ व निर्देशिका
              </div>
              <div className="text-xs text-muted">
                वार्ड 14 · फलोदी नगर पालिका सार्वजनिक केंद्र
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsAdminAuthModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-pill bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold hover:bg-blue-100"
            title="एडमिन सेंटर पासवर्ड"
          >
            <BadgeCheck className="w-4 h-4 fill-blue-600 text-white" />
            <span className="hidden sm:inline">एडमिन पासवर्ड</span>
          </button>
        </div>
      </div>

      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col gap-6">
        {/* Emergency Contacts Section */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-primary" />
              <h3 className="text-base sm:text-lg font-bold text-black">
                जरूरी व आपातकालीन हेल्पलाइन नंबर
              </h3>
            </div>
            <span className="text-xs text-muted hidden sm:inline">
              क्लिक करके तुरंत कॉल करें
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {EMERGENCY_CONTACTS.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 rounded-xl bg-surface border border-solid border-border shadow-xs hover:border-primary/40 transition-colors"
              >
                <div className="flex flex-col gap-0.5 pr-2">
                  <div className="text-sm font-bold text-black">
                    {item.title}
                  </div>
                  <div className="text-xs text-muted">
                    {item.desc}
                  </div>
                </div>
                <a
                  href={`tel:${item.phone}`}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-pill bg-primary-soft text-primary font-numeric font-bold text-xs hover:bg-primary hover:text-white transition-colors shrink-0"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  {item.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Public Facilities Section */}
        <div className="flex flex-col gap-3 mt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              <h3 className="text-base sm:text-lg font-bold text-black">
                प्रमुख स्थानीय सरकारी स्थान व सेवा केंद्र
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setCurrentPortal('admin');
                setAdminView('facilities');
              }}
              className="text-xs sm:text-sm font-semibold text-primary flex items-center gap-1 hover:underline"
            >
              पूर्ण वार्ड मानचित्र देखें
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {facilities.map((fac) => (
              <div
                key={fac.id}
                className="flex items-center justify-between p-4 rounded-xl bg-surface border border-solid border-border shadow-xs hover:border-primary/40 transition-colors"
              >
                <div className="flex flex-col gap-1 pr-2">
                  <div className="text-sm font-bold text-black">
                    {fac.name}
                  </div>
                  <div className="text-xs text-muted">
                    {fac.address} · {fac.timing}
                  </div>
                </div>
                <Badge variant="primary-soft" className="text-xs shrink-0">
                  {fac.category}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Civic Privacy Note */}
        <div className="p-4 sm:p-5 rounded-xl bg-[#FAF9F5] border border-solid border-sandstone flex gap-3.5 items-start mt-2">
          <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed text-[#5F4A24]">
            <strong>नागरिक सुरक्षा व निजता:</strong> वार्ड 14 नागरिक पोर्टल पर दर्ज की जाने वाली सभी शिकायतें गोपनीय रहती हैं। संवेदनशील दस्तावेज या व्यक्तिगत पहचान संख्या सार्वजनिक रूप से प्रकाशित नहीं की जाती।
          </div>
        </div>
      </div>
    </div>
  );
};
