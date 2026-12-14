'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { CitizenHome } from './CitizenHome';
import { SubmitComplaint } from './SubmitComplaint';
import { ComplaintTracking } from './ComplaintTracking';
import { CitizenServices } from './CitizenServices';
import {
  Home,
  PlusCircle,
  ListTodo,
  HelpCircle,
  BadgeCheck,
  ShieldCheck,
  Menu,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const CitizenPortal: React.FC = () => {
  const {
    citizenView,
    setCitizenView,
    isMobilePhoneFrame,
    setIsAdminAuthModalOpen,
  } = useWard();

  const renderContent = () => {
    switch (citizenView) {
      case 'home':
        return <CitizenHome />;
      case 'submit':
        return <SubmitComplaint />;
      case 'tracking':
        return <ComplaintTracking />;
      case 'services':
        return <CitizenServices />;
      default:
        return <CitizenHome />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-background flex flex-col items-center">
      {/* Desktop Civic Top Navigation Bar (Shown on Computer Screens) */}
      <nav className="w-full bg-surface border-b border-border shadow-xs hidden md:block sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div
            onClick={() => setCitizenView('home')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-surface font-bold text-lg shadow-sm">
              MW
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-black tracking-tight leading-none">
                मेरा वार्ड
              </span>
              <span className="text-xs text-muted leading-tight mt-0.5">
                वार्ड 14 · फलोदी नगर पालिका
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="flex items-center gap-1 bg-[#EEF2EE] p-1 rounded-pill">
            <button
              type="button"
              onClick={() => setCitizenView('home')}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold transition-all',
                citizenView === 'home'
                  ? 'bg-primary text-surface shadow-xs'
                  : 'text-[#48534C] hover:text-black'
              )}
            >
              <Home className="w-4 h-4" />
              <span>होम</span>
            </button>

            <button
              type="button"
              onClick={() => setCitizenView('submit')}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold transition-all',
                citizenView === 'submit'
                  ? 'bg-primary text-surface shadow-xs'
                  : 'text-[#48534C] hover:text-black'
              )}
            >
              <PlusCircle className="w-4 h-4" />
              <span>समस्या दर्ज करें</span>
            </button>

            <button
              type="button"
              onClick={() => setCitizenView('tracking')}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold transition-all',
                citizenView === 'tracking'
                  ? 'bg-primary text-surface shadow-xs'
                  : 'text-[#48534C] hover:text-black'
              )}
            >
              <ListTodo className="w-4 h-4" />
              <span>शिकायत स्थिति</span>
            </button>

            <button
              type="button"
              onClick={() => setCitizenView('services')}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-pill text-xs font-semibold transition-all',
                citizenView === 'services'
                  ? 'bg-primary text-surface shadow-xs'
                  : 'text-[#48534C] hover:text-black'
              )}
            >
              <HelpCircle className="w-4 h-4" />
              <span>सेवाएँ व निर्देशिका</span>
            </button>
          </div>

          {/* Admin Auth Blue Tick in Top Nav on Desktop */}
          <button
            type="button"
            onClick={() => setIsAdminAuthModalOpen(true)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100 text-xs font-bold transition-all shadow-2xs group"
            title="प्रशासनिक केंद्र खोलें (पासवर्ड आवश्यक)"
          >
            <BadgeCheck className="w-4 h-4 fill-blue-600 text-white transition-transform group-hover:scale-110" />
            <span>एडमिन सेंटर</span>
          </button>
        </div>
      </nav>

      {/* Main Responsive Body */}
      <div
        className={cn(
          'w-full transition-all duration-300',
          isMobilePhoneFrame
            ? 'max-w-[420px] my-6 rounded-[44px] border-[10px] border-[#202B25] ring-1 ring-black/10 overflow-hidden shadow-2xl relative'
            : 'max-w-none'
        )}
      >
        {isMobilePhoneFrame && (
          <div className="h-6 bg-[#202B25] flex items-center justify-center">
            <div className="w-20 h-3.5 bg-black rounded-b-xl flex items-center justify-center">
              <div className="w-8 h-1 bg-[#3A453F] rounded-full" />
            </div>
          </div>
        )}

        {/* View Render */}
        {renderContent()}

        {/* Mobile Bottom Navigation Bar (Hidden on Desktop) */}
        <div
          className={cn(
            'fixed bottom-0 inset-x-0 h-[72px] bg-surface/95 backdrop-blur-md border-t border-t-solid border-t-border z-40 flex items-center justify-around px-3 shadow-lg md:hidden',
            isMobilePhoneFrame && 'absolute'
          )}
        >
          <button
            type="button"
            onClick={() => setCitizenView('home')}
            className={cn(
              'flex flex-col items-center gap-1 transition-colors flex-1 py-1',
              citizenView === 'home'
                ? 'text-primary font-bold'
                : 'text-muted hover:text-black font-normal'
            )}
          >
            <Home className="w-5 h-5" />
            <span className="text-[11px] leading-none">होम</span>
          </button>

          <button
            type="button"
            onClick={() => setCitizenView('submit')}
            className={cn(
              'flex flex-col items-center gap-1 transition-colors flex-1 py-1',
              citizenView === 'submit'
                ? 'text-primary font-bold'
                : 'text-muted hover:text-black font-normal'
            )}
          >
            <PlusCircle className="w-5 h-5" />
            <span className="text-[11px] leading-none">शिकायत</span>
          </button>

          <button
            type="button"
            onClick={() => setCitizenView('tracking')}
            className={cn(
              'flex flex-col items-center gap-1 transition-colors flex-1 py-1',
              citizenView === 'tracking'
                ? 'text-primary font-bold'
                : 'text-muted hover:text-black font-normal'
            )}
          >
            <ListTodo className="w-5 h-5" />
            <span className="text-[11px] leading-none">स्थिति</span>
          </button>

          <button
            type="button"
            onClick={() => setCitizenView('services')}
            className={cn(
              'flex flex-col items-center gap-1 transition-colors flex-1 py-1',
              citizenView === 'services'
                ? 'text-primary font-bold'
                : 'text-muted hover:text-black font-normal'
            )}
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-[11px] leading-none">सेवाएँ</span>
          </button>
        </div>
      </div>
    </div>
  );
};
