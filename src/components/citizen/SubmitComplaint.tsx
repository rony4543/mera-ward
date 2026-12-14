'use client';

import React, { useState } from 'react';
import { useWard } from '@/context/WardContext';
import { ComplaintCategory } from '@/types';
import { ArrowLeft, Camera, MapPin, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export const SubmitComplaint: React.FC = () => {
  const { setCitizenView, addComplaint } = useWard();

  const [category, setCategory] = useState<ComplaintCategory>('बिजली');
  const [title, setTitle] = useState('गली नंबर 4 की स्ट्रीट लाइट बंद है');
  const [description, setDescription] = useState(
    'पिछले तीन दिनों से लाइट बंद है। रात में मोड़ पर अंधेरा रहता है।'
  );
  const [mohalla, setMohalla] = useState('शांति नगर');
  const [landmark, setLandmark] = useState('हनुमान मंदिर');
  const [photoAdded, setPhotoAdded] = useState(true);
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories: ComplaintCategory[] = ['बिजली', 'पानी', 'सड़क', 'सफाई', 'नाली'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      addComplaint({
        category,
        title,
        description,
        mohalla,
        landmark,
      });
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen pb-28 bg-background antialiased font-sans select-none">
      {/* Top Header */}
      <div className="bg-surface border-b border-solid border-border shadow-xs sticky top-0 z-30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => setCitizenView('home')}
            className="flex items-center justify-center rounded-sm shrink-0 border border-solid border-border size-[40px] text-black hover:bg-[#F4F6F4] transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex flex-col gap-0.5">
            <div className="text-xl sm:text-2xl font-bold text-black leading-tight">
              समस्या दर्ज करें
            </div>
            <div className="text-xs text-muted">
              लगभग 2 मिनट · वार्ड 14 नागरिक शिकायत निवारण
            </div>
          </div>
        </div>
      </div>

      {/* Form Container - Centered and elegant on Computer, Fluid on Mobile */}
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 flex flex-col">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 bg-surface p-5 sm:p-7 rounded-2xl border border-border shadow-xs">
          {/* Progress Indicator */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs text-muted font-medium">
              <span>चरण 1: समस्या विवरण</span>
              <span>चरण 2: स्थान व फोटो</span>
              <span>चरण 3: पुष्टि</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-1.5 grow basis-0 rounded-full bg-primary" />
              <div className={cn("h-1.5 grow basis-0 rounded-full", step >= 2 ? "bg-primary" : "bg-primary-soft")} />
              <div className={cn("h-1.5 grow basis-0 rounded-full", step >= 3 ? "bg-primary" : "bg-primary-soft")} />
            </div>
          </div>

          {/* Category Picker */}
          <div className="flex flex-col gap-2 pt-1">
            <label className="text-sm sm:text-base font-bold text-black">
              श्रेणी चुनें
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const isSelected = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={cn(
                      'py-2 px-4 rounded-pill text-xs sm:text-sm transition-all font-medium',
                      isSelected
                        ? 'bg-primary text-surface font-bold shadow-xs'
                        : 'bg-surface border border-solid border-border text-black hover:border-primary/50'
                    )}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm sm:text-base font-bold text-black">
              क्या समस्या है?
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="समस्या का संक्षिप्त शीर्षक लिखें (उदा. स्ट्रीट लाइट बंद है)"
              className="h-[48px] sm:h-[52px] px-3.5 rounded-sm bg-surface border border-solid border-primary text-sm sm:text-base text-black focus:outline-none focus:ring-2 focus:ring-primary/40 shadow-2xs font-sans"
              required
            />
          </div>

          {/* Detailed Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm sm:text-base font-bold text-black">
              थोड़ा और बताएँ
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="स्थान, समय या परेशानी की पूरी जानकारी दें…"
              rows={3}
              className="min-h-[96px] p-3.5 rounded-sm bg-surface border border-solid border-border text-xs sm:text-sm text-black focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/40 shadow-2xs font-sans"
            />
          </div>

          {/* Locality & Landmark Inputs (Side by side on Computer) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs sm:text-sm font-bold text-black">
                मोहल्ला
              </label>
              <input
                type="text"
                value={mohalla}
                onChange={(e) => setMohalla(e.target.value)}
                className="h-11 px-3.5 rounded-sm bg-surface border border-solid border-border text-xs sm:text-sm text-black focus:outline-none focus:border-primary font-sans"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs sm:text-sm font-bold text-black">
                पहचान स्थल / लैंडमार्क
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="h-11 px-3.5 rounded-sm bg-surface border border-solid border-border text-xs sm:text-sm text-black focus:outline-none focus:border-primary font-sans"
              />
            </div>
          </div>

          {/* Location Pin & Photo Attachment */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            {/* Location Pin Mockup */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-surface border border-solid border-border shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-soft flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="text-xs sm:text-sm font-bold text-black">
                    स्थान का पिन
                  </div>
                  <div className="text-[11px] sm:text-xs text-muted">
                    {mohalla}, फलोदी
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="text-xs sm:text-sm font-bold text-primary hover:underline"
              >
                बदलें
              </button>
            </div>

            {/* Photo Box */}
            <div
              onClick={() => setPhotoAdded(!photoAdded)}
              className="flex items-center p-3 rounded-xl gap-3 bg-surface border border-dashed border-[#AEB8B0] cursor-pointer hover:border-primary transition-colors"
            >
              <div className="w-[70px] h-[58px] flex items-center justify-center rounded-lg shrink-0 bg-[#EDF1EC] text-muted">
                {photoAdded ? (
                  <div className="flex flex-col items-center text-primary">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-[10px] font-semibold mt-0.5">संलग्न</span>
                  </div>
                ) : (
                  <Camera className="w-5 h-5 text-muted" />
                )}
              </div>
              <div className="flex flex-col justify-center gap-0.5">
                <div className="text-xs sm:text-sm font-bold text-black flex items-center gap-1.5">
                  तस्वीर जोड़ें
                  {photoAdded && (
                    <span className="text-[11px] text-primary font-normal">
                      (1 फोटो चयनित)
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-muted leading-tight">
                  चेहरा या पहचान पत्र शामिल न करें
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex flex-col gap-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-[50px] sm:h-[54px] w-full flex items-center justify-center rounded-xl bg-primary text-surface font-bold text-sm sm:text-base hover:bg-primary/95 transition-all shadow-md active:scale-[0.99] disabled:opacity-50"
            >
              {isSubmitting ? 'शिकायत दर्ज की जा रही है…' : 'जाँचें और आगे बढ़ें →'}
            </button>

            <div className="text-[11px] sm:text-xs leading-relaxed text-center text-muted">
              यह नागरिक सेवा डेमो है—कोई वास्तविक विभागीय संदेश नहीं भेजा जाएगा।
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
