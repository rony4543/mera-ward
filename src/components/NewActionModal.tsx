'use client';

import React, { useState } from 'react';
import { useWard } from '@/context/WardContext';
import { ComplaintCategory } from '@/types';
import { Button } from '@/components/ui/button';
import { X, Plus, AlertCircle } from 'lucide-react';

export const NewActionModal: React.FC = () => {
  const { isNewActionModalOpen, setIsNewActionModalOpen, addComplaint, setAdminView } = useWard();

  const [category, setCategory] = useState<ComplaintCategory>('सफाई');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [mohalla, setMohalla] = useState('मुख्य बाजार');
  const [landmark, setLandmark] = useState('');

  if (!isNewActionModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addComplaint({
      category,
      title,
      description,
      mohalla,
      landmark,
    });

    setIsNewActionModalOpen(false);
    setTitle('');
    setDescription('');
    setLandmark('');
    setAdminView('complaints');
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs select-none font-sans">
      <div className="w-full max-w-lg bg-surface rounded-md border border-border shadow-2xl p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center pb-3 border-b border-border">
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-black">
              नई कार्रवाई / शिकायत दर्ज करें
            </h3>
            <span className="text-xs text-muted">
              एडमिन अथवा कंट्रोल रूम द्वारा मैनुअल टिकट निर्माण
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsNewActionModalOpen(false)}
            className="p-1 rounded-sm text-muted hover:text-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-black">श्रेणी</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
              className="h-10 px-3 rounded-sm border border-border text-sm"
            >
              <option value="बिजली">बिजली (Street light / Transformer)</option>
              <option value="पानी">पानी (Pipeline leak / Supply)</option>
              <option value="सफाई">सफाई (Garbage / Sanitation)</option>
              <option value="सड़क">सड़क (Road repair / Pothole)</option>
              <option value="नाली">नाली (Drain blockage)</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-black">शीर्षक / विषय</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="उदा. सब्जी मंडी के पास आवारा पशु अथवा कचरा ढेर"
              required
              className="h-10 px-3 rounded-sm border border-border text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-black">मोहल्ला</label>
              <select
                value={mohalla}
                onChange={(e) => setMohalla(e.target.value)}
                className="h-10 px-3 rounded-sm border border-border text-sm"
              >
                <option value="शांति नगर">शांति नगर</option>
                <option value="स्कूल मार्ग">स्कूल मार्ग</option>
                <option value="मुख्य बाजार">मुख्य बाजार</option>
                <option value="रामदेव कॉलोनी">रामदेव कॉलोनी</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-black">पहचान स्थल</label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="उदा. डाकघर के पास"
                className="h-10 px-3 rounded-sm border border-border text-sm"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-black">विस्तृत विवरण</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="समस्या व स्थिति का ब्यौरा लिखें…"
              className="p-3 rounded-sm border border-border text-sm"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-border mt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsNewActionModalOpen(false)}
            >
              रद्द करें
            </Button>
            <Button type="submit">
              टिकट बनाएँ
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

