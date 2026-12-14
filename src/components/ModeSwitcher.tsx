'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { Smartphone, Monitor, RotateCcw, BadgeCheck, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ModeSwitcher: React.FC = () => {
  const {
    currentPortal,
    setCurrentPortal,
    isMobilePhoneFrame,
    setIsMobilePhoneFrame,
    isAdminAuthenticated,
    setIsAdminAuthModalOpen,
    resetDemoData,
  } = useWard();

  const handleAdminClick = () => {
    if (isAdminAuthenticated) {
      setCurrentPortal('admin');
    } else {
      setIsAdminAuthModalOpen(true);
    }
  };

  return (
    <div className="fixed top-3 right-4 z-50 flex items-center gap-2 p-1.5 rounded-pill bg-surface/90 backdrop-blur-md border border-solid border-border shadow-md select-none font-sans">
      <div className="flex bg-[#EEF2EE] p-1 rounded-pill gap-1">
        <button
          type="button"
          onClick={() => setCurrentPortal('citizen')}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs font-semibold transition-all',
            currentPortal === 'citizen'
              ? 'bg-primary text-surface shadow-xs'
              : 'text-[#48534C] hover:text-black'
          )}
        >
          <Smartphone className="w-3.5 h-3.5" />
          <span>नागरिक पोर्टल</span>
        </button>

        <button
          type="button"
          onClick={handleAdminClick}
          className={cn(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-pill text-xs font-semibold transition-all',
            currentPortal === 'admin'
              ? 'bg-primary text-surface shadow-xs'
              : 'text-[#48534C] hover:text-black'
          )}
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>एडमिन केंद्र</span>
          <BadgeCheck className="w-3.5 h-3.5 fill-blue-600 text-white" />
        </button>
      </div>

      {currentPortal === 'citizen' && (
        <button
          type="button"
          onClick={() => setIsMobilePhoneFrame(!isMobilePhoneFrame)}
          className={cn(
            'hidden sm:flex items-center gap-1 p-1.5 px-2.5 rounded-pill text-xs font-medium border border-border transition-colors',
            isMobilePhoneFrame
              ? 'bg-primary-soft text-primary border-primary font-bold'
              : 'bg-surface text-muted hover:text-black'
          )}
          title="फोन फ्रेम चालू/बंद करें"
        >
          {isMobilePhoneFrame ? 'फोन फ्रेम: ऑन' : 'फोन फ्रेम: ऑफ'}
        </button>
      )}

      <button
        type="button"
        onClick={() => {
          if (confirm('क्या आप डेमो डेटा को मूल स्थिति में रीसेट करना चाहते हैं?')) {
            resetDemoData();
          }
        }}
        className="p-1.5 text-muted hover:text-black rounded-full hover:bg-[#F2F4F2] transition-colors"
        title="डेटा रीसेट करें"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
};
