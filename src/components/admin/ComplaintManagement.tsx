'use client';

import React, { useState } from 'react';
import { useWard } from '@/context/WardContext';
import { ComplaintStatus, ComplaintPriority } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Search,
  CheckSquare,
  Square,
  X,
  Send,
  User,
  AlertTriangle,
  History,
  FileText,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const ComplaintManagement: React.FC = () => {
  const {
    complaints,
    activeComplaintId,
    setActiveComplaintId,
    selectedComplaint,
    updateComplaintStatus,
    addInternalNote,
  } = useWard();

  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [mohallaFilter, setMohallaFilter] = useState<string>('all');
  const [searchLocal, setSearchLocal] = useState<string>('');

  const [selectedIds, setSelectedIds] = useState<string[]>(['MW-14218']);
  const [activeTab, setActiveTab] = useState<'public' | 'internal' | 'history'>('public');

  // Drawer update state
  const [newUpdateText, setNewUpdateText] = useState('');
  const [selectedNewStatus, setSelectedNewStatus] = useState<ComplaintStatus>('काम जारी');
  const [selectedOfficer, setSelectedOfficer] = useState('रवि चौधरी');
  const [selectedPriority, setSelectedPriority] = useState<ComplaintPriority>('सामान्य');

  const complaint = selectedComplaint || complaints[0];

  const filteredComplaints = complaints.filter((c) => {
    if (statusFilter !== 'all' && c.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && c.category !== categoryFilter) return false;
    if (mohallaFilter !== 'all' && c.mohalla !== mohallaFilter) return false;
    if (searchLocal && !c.title.toLowerCase().includes(searchLocal.toLowerCase()) && !c.id.toLowerCase().includes(searchLocal.toLowerCase())) {
      return false;
    }
    return true;
  });

  const toggleSelectRow = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyUpdate = () => {
    if (!complaint) return;
    updateComplaintStatus(
      complaint.id,
      selectedNewStatus,
      newUpdateText || undefined,
      selectedOfficer,
      selectedPriority
    );
    setNewUpdateText('');
    alert(`टिकट ${complaint.id} की स्थिति सफलतापूर्वक अपडेट की गई!`);
  };

  const handleSaveInternalNote = () => {
    if (!complaint || !newUpdateText.trim()) return;
    addInternalNote(complaint.id, newUpdateText);
    setNewUpdateText('');
    alert('आंतरिक नोट सुरक्षित कर लिया गया है।');
  };

  return (
    <div className="flex h-[calc(100vh-76px)] overflow-hidden select-none antialiased">
      {/* Left / Center Table Section */}
      <div className="flex flex-col grow p-7 gap-4 overflow-y-auto">
        {/* Title & Bulk Action */}
        <div className="flex justify-between items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-[27px] font-bold leading-[34px] text-black tracking-tight">
              शिकायत प्रबंधन
            </h2>
            <p className="text-sm leading-[18px] text-muted">
              {complaints.length} रिकॉर्ड · 4 अतिदेय · 2 दोबारा खोले गए
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => alert(`${selectedIds.length} शिकायतों को सामूहिक रूप से सौंपने की विंडो`)}
            className="text-[13px] font-bold text-primary border-primary/30 hover:bg-primary-soft h-[38px]"
          >
            चयनित ({selectedIds.length}) को सौंपें
          </Button>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-wrap gap-2 items-center">
          <div className="h-[40px] flex items-center grow basis-[220px] px-3 rounded-sm bg-surface border border-solid border-border focus-within:border-primary">
            <Search className="w-4 h-4 text-muted mr-2" />
            <input
              type="text"
              value={searchLocal}
              onChange={(e) => setSearchLocal(e.target.value)}
              placeholder="शिकायत खोजें..."
              className="w-full text-[13px] bg-transparent focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-[40px] px-3 rounded-sm bg-surface border border-solid border-border text-[13px] text-black focus:outline-none"
          >
            <option value="all">स्थिति: सभी</option>
            <option value="काम जारी">काम जारी</option>
            <option value="प्राप्त">प्राप्त</option>
            <option value="अतिदेय">अतिदेय</option>
            <option value="समाधान">समाधान</option>
            <option value="दोबारा खुली">दोबारा खुली</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="h-[40px] px-3 rounded-sm bg-surface border border-solid border-border text-[13px] text-black focus:outline-none"
          >
            <option value="all">श्रेणी: सभी</option>
            <option value="बिजली">बिजली</option>
            <option value="पानी">पानी</option>
            <option value="सफाई">सफाई</option>
            <option value="सड़क">सड़क</option>
            <option value="नाली">नाली</option>
          </select>

          <select
            value={mohallaFilter}
            onChange={(e) => setMohallaFilter(e.target.value)}
            className="h-[40px] px-3 rounded-sm bg-surface border border-solid border-border text-[13px] text-black focus:outline-none"
          >
            <option value="all">मोहल्ला: सभी</option>
            <option value="शांति नगर">शांति नगर</option>
            <option value="स्कूल मार्ग">स्कूल मार्ग</option>
            <option value="मुख्य बाजार">मुख्य बाजार</option>
            <option value="रामदेव कॉलोनी">रामदेव कॉलोनी</option>
          </select>
        </div>

        {/* Data Table */}
        <div className="flex flex-col rounded-md overflow-hidden bg-surface border border-solid border-border shadow-2xs">
          {/* Table Header directly from Paper artboard 5-0 */}
          <div className="h-[42px] flex items-center px-3.5 shrink-0 bg-[#FAFBF9] border-b border-border text-[11px] text-muted font-medium">
            <div className="w-[34px] shrink-0">
              <Square className="w-3.5 h-3.5 text-muted" />
            </div>
            <div className="w-[96px] shrink-0">टिकट</div>
            <div className="grow basis-0">शिकायत व श्रेणी</div>
            <div className="w-[104px] shrink-0">मोहल्ला</div>
            <div className="w-[90px] shrink-0">स्थिति</div>
            <div className="w-[94px] shrink-0">जिम्मेदार</div>
            <div className="w-[86px] shrink-0 text-right pr-2">लक्ष्य</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-border">
            {filteredComplaints.map((item) => {
              const isSelected = item.id === complaint?.id;
              const isChecked = selectedIds.includes(item.id);

              return (
                <div
                  key={item.id}
                  onClick={() => setActiveComplaintId(item.id)}
                  className={cn(
                    'min-h-[76px] flex items-center py-2.5 px-3.5 cursor-pointer transition-colors',
                    isSelected
                      ? 'bg-primary-soft'
                      : 'hover:bg-[#FAFBF9]'
                  )}
                >
                  <div
                    className="w-[34px] shrink-0"
                    onClick={(e) => toggleSelectRow(item.id, e)}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-primary" />
                    ) : (
                      <Square className="w-4 h-4 text-muted" />
                    )}
                  </div>

                  <div className="w-[96px] shrink-0 text-[12px] font-numeric font-bold text-black">
                    {item.id}
                  </div>

                  <div className="grow basis-0 pr-2">
                    <div className="text-[13px] font-bold leading-snug text-black">
                      {item.title}
                    </div>
                    <div className="text-[12px] text-muted mt-0.5">
                      {item.category} · {item.priority}
                    </div>
                  </div>

                  <div className="w-[104px] shrink-0 text-[12px] text-black">
                    {item.mohalla}
                  </div>

                  <div className="w-[90px] shrink-0">
                    <Badge
                      variant={
                        item.status === 'अतिदेय' || item.status === 'दोबारा खुली'
                          ? 'danger'
                          : item.status === 'काम जारी'
                          ? 'warning'
                          : 'default'
                      }
                      className="text-[11px] py-0.5"
                    >
                      {item.status}
                    </Badge>
                  </div>

                  <div className="w-[94px] shrink-0 text-[12px] text-black">
                    {item.assignedTo.shortName}
                  </div>

                  <div
                    className={cn(
                      'w-[86px] shrink-0 text-right pr-2 text-[12px] font-numeric',
                      item.status === 'अतिदेय' ? 'text-danger font-bold' : 'text-black'
                    )}
                  >
                    {item.targetDateShort}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Detail Inspection Drawer directly matching Paper artboard 5-0 (472px width) */}
      {complaint && (
        <aside className="w-[472px] min-w-[472px] bg-surface border-l border-solid border-border flex flex-col p-6 gap-4 overflow-y-auto shrink-0 shadow-lg">
          {/* Drawer Top Header */}
          <div className="flex justify-between items-start">
            <div className="flex flex-col gap-1">
              <span className="text-[12px] font-numeric text-muted">
                {complaint.id}
              </span>
              <h3 className="text-[20px] leading-7 font-bold text-black">
                {complaint.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {}}
              className="text-muted hover:text-black p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Status Pills */}
          <div className="flex gap-2">
            <Badge
              variant={
                complaint.status === 'अतिदेय' ? 'danger' : 'warning'
              }
              className="text-xs"
            >
              {complaint.status}
            </Badge>
            <Badge variant="primary-soft" className="text-xs">
              {complaint.category}
            </Badge>
            <Badge variant="outline" className="text-xs">
              वार्ड 14
            </Badge>
          </div>

          {/* Photo & Citizen Info Card */}
          <div className="flex gap-3 p-3 rounded-md bg-[#FAFBF9] border border-border">
            <div className="w-[112px] h-[86px] flex flex-col items-center justify-center rounded-sm shrink-0 bg-[#DDE5DD] text-muted text-center p-2">
              <span className="text-[12px] font-medium leading-tight">संलग्न तस्वीर</span>
            </div>
            <div className="flex flex-col justify-center gap-1 text-[13px]">
              <div>
                <span className="text-muted">स्थान: </span>
                <span className="font-semibold text-black">{complaint.mohalla}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-muted">निवासी: </span>
                <span className="font-semibold text-black">
                  {complaint.citizen.name} · {complaint.citizen.verified ? 'सत्यापित' : 'समीक्षाधीन'}
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="text-muted">दर्ज: </span>
                <span className="text-black font-numeric">{complaint.createdAt}</span>
              </div>
            </div>
          </div>

          {/* Officer Assignment & Priority Controls */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[12px] text-muted">जिम्मेदार</label>
              <select
                value={selectedOfficer}
                onChange={(e) => setSelectedOfficer(e.target.value)}
                className="h-[42px] px-2.5 rounded-[9px] border border-solid border-border text-[13px] text-black bg-surface focus:outline-none focus:border-primary"
              >
                <option value="रवि चौधरी">रवि चौधरी (फील्ड)</option>
                <option value="कविता सोलंकी">कविता सोलंकी (स्वच्छता)</option>
                <option value="अनिल पंवार">अनिल पंवार (जल आपूर्ति)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[12px] text-muted">प्राथमिकता</label>
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value as ComplaintPriority)}
                className="h-[42px] px-2.5 rounded-[9px] border border-solid border-border text-[13px] text-black bg-surface focus:outline-none focus:border-primary"
              >
                <option value="सामान्य">सामान्य</option>
                <option value="उच्च">उच्च</option>
                <option value="तत्काल">तत्काल</option>
              </select>
            </div>
          </div>

          {/* Action Update Tabs */}
          <div className="flex pb-2 gap-4 border-b border-solid border-border">
            <button
              type="button"
              onClick={() => setActiveTab('public')}
              className={cn(
                'text-[13px] transition-colors pb-1',
                activeTab === 'public'
                  ? 'font-bold text-primary border-b-2 border-primary'
                  : 'text-muted hover:text-black'
              )}
            >
              सार्वजनिक अपडेट
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('internal')}
              className={cn(
                'text-[13px] transition-colors pb-1',
                activeTab === 'internal'
                  ? 'font-bold text-primary border-b-2 border-primary'
                  : 'text-muted hover:text-black'
              )}
            >
              आंतरिक नोट ({complaint.internalNotes.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={cn(
                'text-[13px] transition-colors pb-1',
                activeTab === 'history'
                  ? 'font-bold text-primary border-b-2 border-primary'
                  : 'text-muted hover:text-black'
              )}
            >
              इतिहास ({complaint.updates.length})
            </button>
          </div>

          {/* Active Tab Content */}
          {activeTab === 'public' && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted">नई स्थिति चुनें:</span>
                <select
                  value={selectedNewStatus}
                  onChange={(e) => setSelectedNewStatus(e.target.value as ComplaintStatus)}
                  className="h-8 px-2 text-xs rounded-sm border border-border bg-surface font-semibold"
                >
                  <option value="काम जारी">काम जारी</option>
                  <option value="समाधान">समाधान (पूर्ण)</option>
                  <option value="अतिदेय">अतिदेय</option>
                  <option value="प्राप्त">प्राप्त</option>
                </select>
              </div>

              <textarea
                value={newUpdateText}
                onChange={(e) => setNewUpdateText(e.target.value)}
                placeholder="निवासी को दिखने वाला प्रगति अपडेट लिखें (उदा. टीम स्थल पर पहुँच गई है)…"
                rows={3}
                className="min-h-[90px] p-3 rounded-sm border border-solid border-border text-[13px] text-black focus:outline-none focus:border-primary font-sans"
              />

              <div className="flex gap-2.5">
                <Button
                  variant="outline"
                  onClick={handleSaveInternalNote}
                  className="grow basis-0 text-[13px] h-[44px]"
                >
                  नोट सहेजें
                </Button>
                <Button
                  onClick={handleApplyUpdate}
                  className="grow basis-0 text-[13px] h-[44px]"
                >
                  स्थिति अपडेट करें
                </Button>
              </div>
            </div>
          )}

          {activeTab === 'internal' && (
            <div className="flex flex-col gap-3">
              <textarea
                value={newUpdateText}
                onChange={(e) => setNewUpdateText(e.target.value)}
                placeholder="केवल वार्ड अधिकारियों व फील्ड स्टाफ को दिखने वाला गोपनीय नोट लिखें…"
                rows={3}
                className="min-h-[80px] p-3 rounded-sm border border-solid border-border text-[13px] text-black focus:outline-none focus:border-primary font-sans"
              />
              <Button onClick={handleSaveInternalNote} className="h-[40px] text-xs">
                आंतरिक नोट दर्ज करें
              </Button>

              <div className="flex flex-col gap-2 mt-2 divide-y divide-border/60">
                {complaint.internalNotes.length === 0 ? (
                  <span className="text-xs text-muted italic">कोई आंतरिक नोट दर्ज नहीं है।</span>
                ) : (
                  complaint.internalNotes.map((note) => (
                    <div key={note.id} className="pt-2 flex flex-col gap-0.5">
                      <div className="flex justify-between text-[11px] text-muted">
                        <span className="font-semibold text-black">{note.author}</span>
                        <span>{note.time}</span>
                      </div>
                      <p className="text-xs text-black">{note.note}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="flex flex-col gap-3">
              {complaint.updates.map((up) => (
                <div key={up.id} className="p-2.5 rounded-sm bg-[#FAFBF9] border border-border text-xs flex flex-col gap-1">
                  <div className="flex justify-between font-bold text-black">
                    <span>{up.title}</span>
                    <span className="text-muted font-normal font-numeric">{up.time}</span>
                  </div>
                  <p className="text-muted">{up.note}</p>
                </div>
              ))}
            </div>
          )}

          {/* Privacy Note directly from Paper prototype */}
          <div className="p-3 rounded-sm bg-[#FFF9EE] border border-solid border-[#EAD9B8] mt-auto">
            <div className="text-[12px] leading-[18px] text-[#6E552A]">
              आंतरिक नोट केवल अनुमत डेमो भूमिकाओं को दिखते हैं। नागरिक पोर्टल में यह भाग कभी नहीं दिखेगा।
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};

