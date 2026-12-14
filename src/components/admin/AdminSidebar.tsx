'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import {
  LayoutDashboard,
  ClipboardList,
  Hammer,
  UserCheck,
  Users,
  PhoneCall,
  MapPin,
  BellRing,
  FileBarChart2,
  Settings,
  ShieldCheck,
  ArrowLeft,
  Smartphone,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const AdminSidebar: React.FC = () => {
  const { adminView, setAdminView, stats, logoutAdmin } = useWard();

  const navItems = [
    { id: 'overview', label: 'अवलोकन', icon: LayoutDashboard },
    {
      id: 'complaints',
      label: 'शिकायतें',
      icon: ClipboardList,
      badge: stats.overdue > 0 ? `${stats.overdue} अतिदेय` : undefined,
      badgeColor: 'bg-danger text-surface',
    },
    { id: 'projects', label: 'विकास कार्य', icon: Hammer },
    {
      id: 'verifications',
      label: 'निवासी सत्यापन',
      icon: UserCheck,
      badge: stats.pendingVerifications > 0 ? `${stats.pendingVerifications}` : undefined,
      badgeColor: 'bg-warning text-surface',
    },
    { id: 'team', label: 'टीम और कार्य', icon: Users },
    { id: 'contacts', label: 'जरूरी नंबर', icon: PhoneCall },
    { id: 'facilities', label: 'सरकारी स्थान', icon: MapPin },
    { id: 'notices', label: 'सूचनाएँ और सुझाव', icon: BellRing },
    { id: 'reports', label: 'रिपोर्ट', icon: FileBarChart2 },
    { id: 'settings', label: 'सेटिंग्स', icon: Settings },
  ];

  return (
    <aside className="w-[248px] min-w-[248px] bg-primary flex flex-col py-6 px-4 gap-4 text-surface shrink-0 select-none border-r border-[#10382C]">
      {/* Brand Header */}
      <div className="flex flex-col px-2.5 gap-1">
        <div className="text-[25px] leading-[34px] font-bold text-surface tracking-tight">
          मेरा वार्ड
        </div>
        <div className="text-[12px] leading-tight text-[#BDD3C9]">
          वार्ड 14 · फलोदी
        </div>
      </div>

      {/* Return to Citizen Link Button */}
      <button
        type="button"
        onClick={logoutAdmin}
        className="mx-1 py-2 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-[#D3E1DA] hover:text-white text-xs font-semibold flex items-center gap-2 transition-colors border border-white/10"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-blue-300" />
        <span>नागरिक पोर्टल पर लौटें</span>
      </button>

      {/* Nav List */}
      <nav className="flex flex-col gap-1 grow overflow-y-auto pr-1">
        {navItems.map((item) => {
          const isActive = adminView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setAdminView(item.id)}
              className={cn(
                'h-[42px] flex items-center justify-between px-3.5 rounded-sm transition-all text-left text-sm',
                isActive
                  ? 'bg-primary-soft text-primary font-bold shadow-xs'
                  : 'text-[#D3E1DA] hover:bg-white/10 font-medium'
              )}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={cn('w-4 h-4', isActive ? 'text-primary' : 'text-[#A0BFB2]')} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={cn(
                    'text-[10px] px-2 py-0.5 rounded-pill font-numeric font-bold',
                    item.badgeColor
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Admin User Footer directly from Paper prototype */}
      <div className="flex items-center gap-3 py-3 px-2.5 border-t border-[#3C675A] pt-3">
        <div className="w-9 h-9 rounded-full bg-[#266250] flex items-center justify-center font-bold text-xs text-surface font-numeric border border-[#3C675A]">
          SR
        </div>
        <div className="flex flex-col gap-0.5">
          <div className="text-[13px] font-bold leading-none text-surface flex items-center gap-1">
            सीमा राठौड़
            <ShieldCheck className="w-3.5 h-3.5 text-[#A0E2C8]" />
          </div>
          <div className="text-[12px] leading-none text-[#BDD3C9]">
            मुख्य एडमिन · सक्रिय सत्र
          </div>
        </div>
      </div>
    </aside>
  );
};
