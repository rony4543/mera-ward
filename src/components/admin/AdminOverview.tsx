'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { CATEGORY_STATISTICS, TEAM_CAPACITIES } from '@/data/mock-data';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, AlertCircle, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const AdminOverview: React.FC = () => {
  const { stats, complaints, project, setAdminView, setActiveComplaintId } = useWard();

  const overdueComplaints = complaints.filter(
    (c) => c.status === 'अतिदेय' || c.status === 'तत्काल' || c.id === 'MW-14218'
  );

  return (
    <div className="flex flex-col p-7 gap-6 max-w-[1360px] mx-auto select-none antialiased">
      {/* Workspace Subheading & Timestamp */}
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h2 className="text-[27px] leading-9 font-bold text-black tracking-tight">
            आज का कार्यक्षेत्र
          </h2>
          <p className="text-sm leading-[18px] text-muted">
            पहले अतिदेय शिकायतें और लंबित सत्यापन देखें।
          </p>
        </div>
        <div className="text-[13px] text-muted font-numeric">
          डेटा: 5 नवम्बर 2026, 10:45
        </div>
      </div>

      {/* 5 KPI Stat Cards directly from Paper artboard 4-0 */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div
          onClick={() => setAdminView('complaints')}
          className="p-4 rounded-[12px] bg-surface border border-solid border-border cursor-pointer hover:border-primary/40 transition-colors shadow-2xs"
        >
          <div className="text-[27px] font-numeric font-bold leading-[34px] text-black">
            {stats.total > 0 ? stats.total : 24}
          </div>
          <div className="text-[13px] text-muted mt-0.5">
            कुल शिकायतें
          </div>
        </div>

        <div
          onClick={() => setAdminView('complaints')}
          className="p-4 rounded-[12px] bg-surface border border-solid border-border cursor-pointer hover:border-primary/40 transition-colors shadow-2xs"
        >
          <div className="text-[27px] font-numeric font-bold leading-[34px] text-black">
            {stats.active > 0 ? stats.active : 15}
          </div>
          <div className="text-[13px] text-muted mt-0.5">
            सक्रिय
          </div>
        </div>

        <div
          onClick={() => setAdminView('complaints')}
          className="p-4 rounded-[12px] bg-surface border border-solid border-border cursor-pointer hover:border-primary/40 transition-colors shadow-2xs"
        >
          <div className="text-[27px] font-numeric font-bold leading-[34px] text-primary">
            {stats.resolved > 0 ? stats.resolved : 7}
          </div>
          <div className="text-[13px] text-muted mt-0.5">
            समाधान
          </div>
        </div>

        <div
          onClick={() => setAdminView('complaints')}
          className="p-4 rounded-[12px] bg-[#FFF7F0] border border-solid border-[#E9C8B7] cursor-pointer hover:border-danger/60 transition-colors shadow-2xs"
        >
          <div className="text-[27px] font-numeric font-bold leading-[34px] text-danger flex items-center justify-between">
            {stats.overdue > 0 ? stats.overdue : 4}
            <AlertCircle className="w-5 h-5 text-danger opacity-80" />
          </div>
          <div className="text-[13px] text-danger font-medium mt-0.5">
            अतिदेय
          </div>
        </div>

        <div
          onClick={() => setAdminView('verifications')}
          className="p-4 rounded-[12px] bg-surface border border-solid border-border cursor-pointer hover:border-warning/60 transition-colors shadow-2xs"
        >
          <div className="text-[27px] font-numeric font-bold leading-[34px] text-warning flex items-center justify-between">
            {stats.pendingVerifications > 0 ? stats.pendingVerifications : 3}
            <Clock className="w-5 h-5 text-warning opacity-80" />
          </div>
          <div className="text-[13px] text-muted mt-0.5">
            सत्यापन लंबित
          </div>
        </div>
      </div>

      {/* Main Grid: Priority Table on Left, Category + Team Capacity on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Priority / Urgent Table */}
        <div className="lg:col-span-8 flex flex-col rounded-md bg-surface border border-solid border-border shadow-2xs overflow-hidden">
          <div className="h-[56px] flex items-center justify-between px-5 shrink-0 border-b border-solid border-border">
            <h3 className="text-[17px] font-bold leading-[22px] text-black">
              तत्काल / अतिदेय शिकायतें
            </h3>
            <button
              type="button"
              onClick={() => setAdminView('complaints')}
              className="text-[13px] font-bold text-primary hover:underline flex items-center gap-1"
            >
              सभी {complaints.length} देखें
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Table Headers */}
          <div className="h-[38px] flex items-center px-4 shrink-0 bg-[#FAFBF9] border-b border-border text-[12px] text-muted font-medium">
            <div className="w-[110px] shrink-0">टिकट</div>
            <div className="grow basis-0">शिकायत व स्थान</div>
            <div className="w-[120px] shrink-0">जिम्मेदार</div>
            <div className="w-[90px] shrink-0">लक्ष्य</div>
            <div className="w-[100px] shrink-0 text-right pr-2">स्थिति</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-border">
            {overdueComplaints.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setActiveComplaintId(item.id);
                  setAdminView('complaints');
                }}
                className="min-h-[70px] flex items-center py-3 px-4 hover:bg-[#F9FAF8] cursor-pointer transition-colors"
              >
                <div className="w-[110px] shrink-0 text-[13px] font-numeric font-medium text-black">
                  {item.id}
                </div>
                <div className="grow basis-0 pr-3">
                  <div className="text-[13px] font-bold leading-snug text-black">
                    {item.title}
                  </div>
                  <div className="text-[12px] text-muted mt-0.5">
                    {item.mohalla} · {item.category}
                  </div>
                </div>
                <div className="w-[120px] shrink-0 text-[13px] text-black">
                  {item.assignedTo.shortName}
                </div>
                <div
                  className={cn(
                    'w-[90px] shrink-0 text-[13px] font-numeric',
                    item.status === 'अतिदेय' ? 'text-danger font-semibold' : 'text-black'
                  )}
                >
                  {item.targetDateShort}
                </div>
                <div className="w-[100px] shrink-0 text-right pr-2">
                  <Badge
                    variant={
                      item.status === 'अतिदेय'
                        ? 'danger'
                        : item.status === 'तत्काल'
                        ? 'warning'
                        : 'primary-soft'
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Category Distribution + Team Capacity */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          {/* Category Bar Breakdown */}
          <div className="flex flex-col p-4 rounded-md gap-3 bg-surface border border-solid border-border shadow-2xs">
            <h4 className="text-base font-bold leading-5 text-black">
              किस श्रेणी में सबसे अधिक काम?
            </h4>
            <div className="flex flex-col gap-2.5 pt-1">
              {CATEGORY_STATISTICS.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2.5">
                  <span className="w-[58px] text-[12px] shrink-0 font-medium text-black">
                    {cat.name}
                  </span>
                  <div className="h-[9px] grow basis-0 rounded-full bg-[#EDF2EE] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${cat.percentage}%`,
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                  <span className="w-[20px] text-[12px] shrink-0 font-numeric text-right font-medium text-black">
                    {cat.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Team Capacity */}
          <div className="flex flex-col p-4 rounded-md gap-3 bg-surface border border-solid border-border shadow-2xs">
            <div className="flex justify-between items-center">
              <h4 className="text-base font-bold leading-5 text-black">
                टीम क्षमता
              </h4>
              <button
                type="button"
                onClick={() => setAdminView('team')}
                className="text-xs font-semibold text-primary hover:underline"
              >
                सभी
              </button>
            </div>
            <div className="flex flex-col gap-2 divide-y divide-border/60">
              {TEAM_CAPACITIES.map((member) => (
                <div key={member.name} className="flex justify-between items-center pt-2">
                  <div className="flex flex-col">
                    <span className="text-[13px] font-medium text-black">
                      {member.name}
                    </span>
                    <span className="text-[11px] text-muted">
                      {member.category}
                    </span>
                  </div>
                  <span
                    className={cn(
                      'text-[13px] font-numeric font-medium',
                      member.overdueCount ? 'text-danger font-semibold' : 'text-black'
                    )}
                  >
                    {member.overdueCount
                      ? `${member.activeCount} · ${member.overdueCount} अतिदेय`
                      : `${member.activeCount} सक्रिय`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Active Project Highlight + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Project Card */}
        <div
          onClick={() => setAdminView('projects')}
          className="lg:col-span-8 flex flex-col sm:flex-row p-4 rounded-md gap-4 bg-surface border border-solid border-border shadow-2xs cursor-pointer hover:border-primary/40 transition-colors"
        >
          <div
            className="w-full sm:w-[160px] h-[112px] rounded-sm shrink-0 bg-cover bg-center border border-border"
            style={{
              backgroundImage: `url(${project.imageUrl})`,
            }}
          />
          <div className="flex flex-col gap-2 justify-center grow">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold leading-5 text-black">
                {project.title}
              </h4>
              <Badge variant="primary-soft" className="text-xs font-numeric">
                {project.progress}% पूर्ण
              </Badge>
            </div>
            <div className="text-[12px] text-muted">
              {project.team} · प्रतिनिधि तस्वीर
            </div>
            <div className="h-1.5 w-full rounded-full bg-primary-soft overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${project.progress}%` }}
              />
            </div>
            <div className="text-[12px] text-muted font-numeric">
              ₹18.4 लाख में ₹11.2 लाख दर्ज · लक्ष्य: {project.targetDate}
            </div>
          </div>
        </div>

        {/* Live Activity Feed */}
        <div className="lg:col-span-4 flex flex-col p-4 rounded-md gap-2.5 shrink-0 bg-surface border border-solid border-border shadow-2xs">
          <h4 className="text-base font-bold leading-5 text-black">
            हाल की गतिविधि
          </h4>
          <div className="flex flex-col gap-2 text-[13px] text-black">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              <span>सीमा ने निवासी आवेदन RV-008 मंजूर किया</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              <span>रवि ने MW-14218 पर निरीक्षण जोड़ा</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-sandstone mt-1.5 shrink-0" />
              <span>परियोजना PRJ-003 का खर्च अपडेट हुआ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

