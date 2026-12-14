'use client';

import React, { useState } from 'react';
import { useWard } from '@/context/WardContext';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, XCircle, HelpCircle, FileText, ShieldAlert, MapPin, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ResidentVerificationView: React.FC = () => {
  const {
    verifications,
    selectedVerificationId,
    setSelectedVerificationId,
    selectedVerification,
    approveVerification,
    rejectVerification,
    requestVerificationInfo,
  } = useWard();

  const [reviewNote, setReviewNote] = useState(
    'दस्तावेज़ पर शांति नगर का पता पढ़ा जा रहा है। नाम आवेदन से मेल खाता है।'
  );

  const verification = selectedVerification || verifications[0];

  const handleApprove = () => {
    approveVerification(verification.id);
    alert(`निवासी आवेदन ${verification.id} स्वीकृत! नागरिक को सत्यापित बैज आवंटित किया गया।`);
  };

  const handleReject = () => {
    const reason = prompt('अस्वीकृति का कारण दर्ज करें:', 'दस्तावेज़ में पता स्पष्ट नहीं है');
    if (reason) {
      rejectVerification(verification.id, reason);
      alert(`आवेदन ${verification.id} अस्वीकृत किया गया।`);
    }
  };

  const handleRequestInfo = () => {
    requestVerificationInfo(verification.id);
    alert(`आवेदन ${verification.id}: नागरिक को अतिरिक्त दस्तावेज जमा करने का संदेश प्रेषित किया गया।`);
  };

  return (
    <div className="flex p-7 gap-4 h-[calc(100vh-76px)] overflow-hidden select-none antialiased max-w-[1400px] mx-auto">
      {/* Left Application Queue (330px width directly from Paper artboard 6-0) */}
      <div className="w-[330px] flex flex-col rounded-md shrink-0 bg-surface border border-solid border-border shadow-2xs overflow-hidden">
        <div className="p-4 border-b border-solid border-border">
          <h3 className="text-[20px] font-bold leading-6 text-black">
            सत्यापन आवेदन
          </h3>
          <div className="text-[13px] text-muted mt-0.5 font-numeric">
            {verifications.filter((v) => v.status === 'pending').length} लंबित · {verifications.length} कुल
          </div>
        </div>

        {/* Application List */}
        <div className="divide-y divide-border overflow-y-auto grow">
          {verifications.map((item) => {
            const isSelected = item.id === verification.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedVerificationId(item.id)}
                className={cn(
                  'py-3.5 px-4 cursor-pointer transition-colors',
                  isSelected
                    ? 'bg-primary-soft border-l-4 border-l-primary'
                    : 'hover:bg-[#FAFBF9]'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold leading-[18px] text-black">
                    {item.id} · {item.applicantName}
                  </span>
                  {item.status === 'approved' && (
                    <Badge variant="primary-soft" className="text-[11px] py-0">
                      मंजूर
                    </Badge>
                  )}
                  {item.status === 'rejected' && (
                    <Badge variant="danger" className="text-[11px] py-0">
                      अस्वीकृत
                    </Badge>
                  )}
                  {item.status === 'info_requested' && (
                    <Badge variant="warning" className="text-[11px] py-0">
                      जानकारी अपेक्षित
                    </Badge>
                  )}
                </div>
                <div className="text-[12px] text-muted mt-0.5">
                  {item.mohalla} · {item.time}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Verification Details Workspace directly from Paper artboard 6-0 */}
      <div className="flex flex-col grow p-6 rounded-md gap-4 bg-surface border border-solid border-border shadow-2xs overflow-y-auto">
        {/* Applicant Header */}
        <div className="flex justify-between items-start">
          <div className="flex flex-col gap-0.5">
            <h2 className="text-[22px] font-bold leading-7 text-black flex items-center gap-2">
              {verification.applicantName}
              <span className="text-sm font-normal text-muted">
                ({verification.id})
              </span>
            </h2>
            <div className="text-[13px] text-muted">
              उपयोगकर्ता: {verification.username} · मोबाइल: {verification.phoneMasked}
            </div>
          </div>

          <Badge
            variant={
              verification.status === 'approved'
                ? 'primary-soft'
                : verification.status === 'rejected'
                ? 'danger'
                : 'warning'
            }
            className="text-xs py-1"
          >
            {verification.statusLabel}
          </Badge>
        </div>

        {/* Address & GPS Disclosure Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-black flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-primary" />
              जमा पता
            </label>
            <div className="p-3.5 rounded-sm border border-solid border-border bg-[#FAFBF9] text-[13px] leading-relaxed text-black">
              {verification.submittedAddress}
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-bold text-black flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-warning" />
              स्थान जानकारी
            </label>
            <div className="p-3.5 rounded-sm border border-solid border-border bg-[#FAFBF9] text-[13px] leading-relaxed text-black">
              {verification.locationInfo}
            </div>
          </div>
        </div>

        {/* Document Inspection & Review Note Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
          {/* Document Preview Box directly from Paper design */}
          <div className="md:col-span-6 h-[230px] flex flex-col p-4 rounded-[12px] gap-3 bg-[#F2EEE5] border border-solid border-border shadow-2xs">
            <div className="text-[12px] font-bold text-danger">
              {verification.documentType}
            </div>
            <div className="h-[54px] rounded-[8px] bg-surface flex items-center px-4 justify-between border border-border">
              <div className="flex items-center gap-2 text-xs font-semibold text-black">
                <FileText className="w-4 h-4 text-primary" />
                पहचान व निवास पत्र डेमो
              </div>
              <span className="text-[10px] text-muted">PDF 1.4 MB</span>
            </div>
            <div className="h-2.5 w-[70%] rounded-full bg-[#D6D1C7]" />
            <div className="h-2.5 w-[54%] rounded-full bg-[#D6D1C7]" />
            <div className="h-2.5 w-[62%] rounded-full bg-[#D6D1C7]" />
          </div>

          {/* Review Note & Disclaimer */}
          <div className="md:col-span-6 flex flex-col gap-2">
            <label className="text-sm font-bold text-black">
              समीक्षा नोट
            </label>
            <textarea
              value={reviewNote}
              onChange={(e) => setReviewNote(e.target.value)}
              rows={4}
              className="min-h-[120px] p-3 rounded-sm border border-solid border-border text-[13px] text-black focus:outline-none focus:border-primary font-sans"
            />
            <div className="text-[12px] leading-[18px] text-muted">
              दस्तावेज़ केवल सत्यापन-अनुमति वाली भूमिका देख सकती है। डेमो में कोई वास्तविक फ़ाइल संग्रहित नहीं होती।
            </div>
          </div>
        </div>

        {/* Action Controls directly from Paper artboard 6-0 */}
        <div className="flex justify-end gap-3 pt-3 border-t border-border mt-auto">
          <Button
            variant="danger"
            onClick={handleReject}
            className="h-[44px] px-4 text-[13px]"
          >
            <XCircle className="w-4 h-4 mr-1.5" />
            कारण सहित अस्वीकार
          </Button>

          <Button
            variant="outline"
            onClick={handleRequestInfo}
            className="h-[44px] px-4 text-[13px] border-warning text-warning hover:bg-[#FFF2DE]"
          >
            <HelpCircle className="w-4 h-4 mr-1.5" />
            और जानकारी माँगें
          </Button>

          <Button
            onClick={handleApprove}
            className="h-[44px] px-5 text-[13px] bg-primary text-surface font-bold"
          >
            <CheckCircle2 className="w-4 h-4 mr-1.5" />
            निवासी मंजूर करें
          </Button>
        </div>
      </div>
    </div>
  );
};

