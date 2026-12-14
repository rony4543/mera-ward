'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { Search, Bell, Plus, LogOut, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface AdminTopBarProps {
  title: string;
}

export const AdminTopBar: React.FC<AdminTopBarProps> = ({ title }) => {
  const { globalSearch, setGlobalSearch, setIsNewActionModalOpen, logoutAdmin } = useWard();

  return (
    <header className="h-[76px] flex items-center justify-between px-7 bg-surface border-b border-solid border-border shrink-0 select-none">
      {/* Title & Date */}
      <div className="flex items-center gap-3">
        <h1 className="text-[20px] font-bold leading-6 text-black">
          {title}
        </h1>
        <Badge variant="primary-soft" className="text-[12px] font-medium">
          5 नवम्बर 2026 · IST
        </Badge>
      </div>

      {/* Search, Notifications, Action Button & Exit Admin */}
      <div className="flex items-center gap-3">
        <div className="w-[240px] lg:w-[260px] h-[40px] flex items-center px-3.5 rounded-sm border border-solid border-border bg-surface focus-within:border-primary transition-colors">
          <Search className="w-4 h-4 text-muted mr-2 shrink-0" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="शिकायत, निवासी या परियोजना खोजें"
            className="w-full text-[13px] text-black placeholder:text-muted focus:outline-none bg-transparent font-sans"
          />
        </div>

        {/* Notifications */}
        <button
          type="button"
          onClick={() => alert('अलर्ट: 4 अतिदेय शिकायतें और 3 नए निवासी आवेदन समीक्षा हेतु लंबित हैं।')}
          className="flex items-center justify-center rounded-sm shrink-0 border border-solid border-border size-[40px] text-black hover:bg-[#F4F6F4] relative transition-colors"
          title="सूचनाएँ"
        >
          <Bell className="w-4 h-4 text-black" />
          <span className="absolute -top-1 -right-1 size-5 rounded-full bg-danger text-surface font-numeric font-bold text-[10px] flex items-center justify-center border-2 border-surface">
            3
          </span>
        </button>

        {/* Action Button */}
        <Button
          onClick={() => setIsNewActionModalOpen(true)}
          className="h-[40px] px-3.5 rounded-sm bg-primary text-surface font-bold text-[13px] hover:bg-primary/90 flex items-center gap-1.5 shadow-xs"
        >
          <Plus className="w-4 h-4" />
          नई कार्रवाई
        </Button>

        {/* Return to Citizen View */}
        <Button
          variant="outline"
          onClick={logoutAdmin}
          className="h-[40px] px-3.5 rounded-sm border-blue-200 text-blue-700 bg-blue-50/60 hover:bg-blue-100 font-bold text-[13px] flex items-center gap-1.5"
          title="नागरिक पोर्टल पर लौटें"
        >
          <LogOut className="w-4 h-4" />
          नागरिक पोर्टल
        </Button>
      </div>
    </header>
  );
};
