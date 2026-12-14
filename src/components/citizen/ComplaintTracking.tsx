'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  Clock,
  UserCheck,
  Calendar,
  MapPin,
  CheckCircle2,
  FileText,
  BadgeCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const ComplaintTracking: React.FC = () => {
  const {
    setCitizenView,
    complaints,
    activeComplaintId,
    setActiveComplaintId,
    selectedComplaint,
    setIsAdminAuthModalOpen,
  } = useWard();

  const complaint = selectedComplaint || complaints[0];

  return (
    <div className="flex flex-col min-h-screen pb-28 bg-background antialiased font-sans select-none">
      {/* Top Header */}
      <div className="bg-surface border-b border-solid border-border shadow-xs sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={() => setCitizenView('home')}
              className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              होम पर लौटें
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xs font-numeric text-muted bg-[#F2F4F2] px-3 py-1 rounded-md font-bold">
                {complaint.id}
              </span>
              <button
                type="button"
                onClick={() => setIsAdminAuthModalOpen(true)}
                className="text-blue-600 hover:text-blue-700"
                title="एडमिन पासवर्ड"
              >
                <BadgeCheck className="w-5 h-5 fill-blue-600 text-white" />
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black leading-tight">
              {complaint.title}
            </h2>

            <div className="flex flex-wrap gap-2 shrink-0">
              <Badge
                variant={
                  complaint.status === 'अतिदेय'
                    ? 'danger'
                    : complaint.status === 'समाधान'
                    ? 'primary-soft'
                    : 'warning'
                }
                className="text-xs sm:text-sm font-semibold py-1"
              >
                {complaint.status}
              </Badge>
              <Badge variant="primary-soft" className="text-xs sm:text-sm py-1">
                {complaint.category}
              </Badge>
              <Badge variant="outline" className="text-xs sm:text-sm text-muted py-1">
                {complaint.mohalla}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Ticket Selector Pills */}
      <div className="bg-[#F0F2EE] border-b border-border py-2.5 px-4 sm:px-6 sticky top-[105px] sm:top-[115px] z-20">
        <div className="max-w-5xl mx-auto flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-xs text-muted font-medium whitespace-nowrap hidden sm:inline">
            आपकी शिकायतें:
          </span>
          {complaints.map((c) => {
            const isCurrent = c.id === complaint.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActiveComplaintId(c.id)}
                className={cn(
                  'px-3 py-1.5 rounded-pill text-xs whitespace-nowrap transition-colors font-medium',
                  isCurrent
                    ? 'bg-primary text-surface font-bold shadow-xs'
                    : 'bg-surface text-black border border-border hover:bg-white/80'
                )}
              >
                {c.id} · {c.category} ({c.status})
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Content Grid: Computer = 2 Columns, Mobile = Stacked */}
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left Column: Complaint Metadata & Responsible Team */}
        <div className="md:col-span-5 flex flex-col gap-4">
          {/* Location & Ticket Info Card */}
          <div className="flex p-4 rounded-xl gap-3.5 bg-surface border border-solid border-border shadow-xs">
            <div className="w-[86px] h-[82px] flex flex-col items-center justify-center rounded-lg shrink-0 bg-[#DCE4DA] text-muted gap-1">
              <MapPin className="w-5 h-5 text-primary" />
              <span className="text-[11px] font-medium">संलग्न फोटो</span>
            </div>
            <div className="flex flex-col grow basis-0 gap-1 justify-center">
              <span className="text-xs text-muted">स्थान व पहचान</span>
              <div className="text-sm font-bold leading-snug text-black">
                {complaint.mohalla} · {complaint.landmark}
              </div>
              <div className="text-xs text-muted flex items-center gap-1 mt-0.5">
                <Calendar className="w-3.5 h-3.5" />
                दर्ज: {complaint.createdAt}
              </div>
            </div>
          </div>

          {/* Assigned Officer & Target Date */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-surface border border-solid border-border shadow-xs">
              <div className="text-xs text-muted flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-primary" />
                जिम्मेदार अधिकारी
              </div>
              <div className="text-sm mt-1.5 font-bold leading-tight text-black">
                {complaint.assignedTo.name}
              </div>
              <div className="text-[11px] text-muted mt-0.5">
                {complaint.assignedTo.role}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-surface border border-solid border-border shadow-xs">
              <div className="text-xs text-muted flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-warning" />
                लक्ष्य समाधान तिथि
              </div>
              <div className="text-sm mt-1.5 font-numeric font-bold leading-tight text-black">
                {complaint.targetDate}
              </div>
              <div className="text-[11px] text-muted mt-0.5">
                SLA समय-सीमा
              </div>
            </div>
          </div>

          {/* Description Box */}
          <div className="p-4 rounded-xl bg-surface border border-border shadow-xs flex flex-col gap-1.5">
            <span className="text-xs font-bold text-black">शिकायत विवरण:</span>
            <p className="text-xs sm:text-sm text-black leading-relaxed">
              {complaint.description}
            </p>
          </div>
        </div>

        {/* Right Column: Live Audit Timeline */}
        <div className="md:col-span-7 flex flex-col p-5 sm:p-6 rounded-2xl bg-surface border border-solid border-border shadow-xs">
          <div className="pb-4 border-b border-border flex items-center justify-between">
            <h3 className="text-base sm:text-lg font-bold text-black flex items-center gap-2">
              <span>कार्य प्रगति एवं समयरेखा</span>
              <span className="text-xs font-numeric font-normal text-muted">
                ({complaint.updates.length} अपडेट्स)
              </span>
            </h3>
            <Badge variant="primary-soft" className="text-[11px]">
              लाइव ट्रैकिंग
            </Badge>
          </div>

          {/* Timeline Nodes */}
          <div className="flex flex-col pt-4">
            {complaint.updates.map((update, index) => {
              const isLast = index === complaint.updates.length - 1;
              return (
                <div key={update.id} className="flex min-h-[96px] gap-3.5">
                  <div className="flex flex-col items-center">
                    <div
                      className={cn(
                        'rounded-full shrink-0 size-3 mt-1',
                        index === 0
                          ? 'bg-primary ring-4 ring-primary/20'
                          : index === 1
                          ? 'bg-sandstone border-2 border-solid border-warning'
                          : 'bg-primary'
                      )}
                    />
                    {!isLast && <div className="w-[2px] grow basis-0 bg-border my-1" />}
                  </div>

                  <div className="flex flex-col pb-4 gap-1 grow">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-bold text-black">
                        {update.title}
                      </div>
                      <div className="text-xs font-numeric text-muted">
                        {update.time}
                      </div>
                    </div>
                    <div className="text-xs sm:text-sm leading-relaxed text-muted">
                      {update.note}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
