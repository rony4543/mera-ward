'use client';

import React, { useState } from 'react';
import { useWard } from '@/context/WardContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CheckCircle, Circle, Clock, Plus, Edit2, TrendingUp, Calendar, IndianRupee } from 'lucide-react';

export const ProjectDetailView: React.FC = () => {
  const { project, updateProjectProgress } = useWard();

  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [newProgress, setNewProgress] = useState(project.progress);
  const [updateText, setUpdateText] = useState('');

  const handleSaveProgress = () => {
    updateProjectProgress(newProgress, updateText || undefined);
    setIsUpdateModalOpen(false);
    setUpdateText('');
    alert('परियोजना की प्रगति और सार्वजनिक अपडेट सफलतापूर्वक सहेज लिए गए हैं!');
  };

  return (
    <div className="flex flex-col p-7 gap-6 max-w-[1360px] mx-auto select-none antialiased">
      {/* Header & Action Controls directly from Paper artboard 7-0 */}
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <span className="text-[13px] text-muted font-numeric">
            विकास कार्य / {project.id}
          </span>
          <h2 className="text-[28px] leading-tight font-bold text-black tracking-tight">
            {project.title}
          </h2>
          <p className="text-sm leading-[18px] text-muted">
            {project.location} · {project.category} · {project.team}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            onClick={() => {
              const val = prompt('परियोजना का नया नाम दर्ज करें:', project.title);
              if (val) alert('परियोजना का विवरण अपडेट किया गया।');
            }}
            className="h-[42px] px-4 rounded-sm text-[13px] font-bold text-black border-border"
          >
            <Edit2 className="w-4 h-4 mr-1.5" />
            संपादित करें
          </Button>

          <Button
            onClick={() => setIsUpdateModalOpen(true)}
            className="h-[42px] px-4 rounded-sm bg-primary text-surface font-bold text-[13px] hover:bg-primary/90"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            सार्वजनिक अपडेट जोड़ें
          </Button>
        </div>
      </div>

      {/* Hero Visual & Budget Matrix directly from Paper artboard 7-0 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Photo Box */}
        <div
          className="lg:col-span-5 h-[240px] rounded-md bg-cover bg-center border border-border shadow-2xs"
          style={{
            backgroundImage: `url(${project.imageUrl})`,
          }}
        />

        {/* Progress & Budget Statistics */}
        <div className="lg:col-span-7 flex flex-col p-5 rounded-md gap-4 bg-surface border border-solid border-border shadow-2xs justify-between">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-[12px] text-muted">स्थिति</span>
              <span className="text-[15px] font-bold leading-5 text-primary">
                काम जारी · {project.progress}%
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[12px] text-muted">लक्ष्य</span>
              <span className="text-[15px] font-numeric font-bold leading-5 text-black">
                {project.targetDate}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-[10px] rounded-full bg-primary-soft overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: `${project.progress}%` }}
            />
          </div>

          {/* 3 Budget Columns directly from Paper design */}
          <div className="grid grid-cols-3 gap-3 pt-1 border-t border-border/80">
            <div className="flex flex-col">
              <span className="text-[12px] text-muted">प्रस्तावित बजट</span>
              <span className="text-lg font-bold leading-6 text-black font-numeric">
                {project.proposedBudget}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] text-muted">स्वीकृत</span>
              <span className="text-lg font-bold leading-6 text-black font-numeric">
                {project.approvedBudget}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[12px] text-muted">दर्ज खर्च</span>
              <span className="text-lg font-bold leading-6 text-black font-numeric">
                {project.spentBudget}
              </span>
            </div>
          </div>

          <div className="p-2.5 rounded-[9px] bg-[#F8F4EC] text-[12px] text-muted">
            प्रतिनिधि तस्वीर · यह काल्पनिक परियोजना पूर्ण होने का प्रमाण नहीं है।
          </div>
        </div>
      </div>

      {/* Milestones & Public Updates Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Milestones Checklist */}
        <div className="lg:col-span-7 flex flex-col p-5 rounded-md gap-3 bg-surface border border-solid border-border shadow-2xs">
          <h3 className="text-[17px] font-bold leading-6 text-black">
            मील के पत्थर
          </h3>
          <div className="divide-y divide-border/60 flex flex-col">
            {project.milestones.map((m) => (
              <div key={m.id} className="py-2.5 flex justify-between items-center text-[13px]">
                <div className="flex items-center gap-2">
                  {m.status === 'completed' && (
                    <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                  )}
                  {m.status === 'in_progress' && (
                    <div className="w-4 h-4 rounded-full border-2 border-warning bg-sandstone shrink-0" />
                  )}
                  {m.status === 'pending' && (
                    <Circle className="w-4 h-4 text-muted shrink-0" />
                  )}
                  <span className={cn('text-black', m.status === 'completed' && 'font-medium')}>
                    {m.title}
                  </span>
                </div>
                <span
                  className={cn(
                    'font-numeric',
                    m.status === 'in_progress'
                      ? 'text-warning font-bold'
                      : 'text-muted'
                  )}
                >
                  {m.date}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Public Updates Log (410px width directly from Paper artboard 7-0) */}
        <div className="lg:col-span-5 flex flex-col p-5 rounded-md gap-3 bg-surface border border-solid border-border shadow-2xs">
          <h3 className="text-[17px] font-bold leading-6 text-black">
            सार्वजनिक अपडेट
          </h3>
          <div className="flex flex-col gap-3">
            {project.publicUpdates.map((item) => (
              <div
                key={item.id}
                className="text-[13px] leading-relaxed text-black p-2.5 rounded-sm bg-[#FAFBF9] border border-border"
              >
                <span className="font-bold text-primary mr-1">{item.date}:</span>
                {item.content}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Progress Modal */}
      {isUpdateModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface p-6 rounded-md shadow-2xl flex flex-col gap-4 border border-border">
            <h3 className="text-lg font-bold text-black">
              सार्वजनिक प्रगति व खर्च अपडेट करें
            </h3>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold">
                प्रगति प्रतिशत ({newProgress}%)
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={newProgress}
                onChange={(e) => setNewProgress(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-semibold">सार्वजनिक सूचना</label>
              <textarea
                value={updateText}
                onChange={(e) => setUpdateText(e.target.value)}
                placeholder="नागरिकों को सूचित करने हेतु अद्यतन कार्य का विवरण लिखें…"
                rows={3}
                className="p-3 border border-border rounded-sm text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setIsUpdateModalOpen(false)}>
                रद्द करें
              </Button>
              <Button onClick={handleSaveProgress}>
                सहेजें व प्रकाशित करें
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
