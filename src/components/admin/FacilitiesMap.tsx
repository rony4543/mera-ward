'use client';

import React, { useState } from 'react';
import { useWard } from '@/context/WardContext';
import { CivicFacility } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Building, School, Stethoscope, Droplet, Users, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export const FacilitiesMapView: React.FC = () => {
  const {
    facilities,
    selectedFacilityId,
    setSelectedFacilityId,
    selectedFacility,
  } = useWard();

  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const facility = selectedFacility || facilities[0];

  const filteredFacilities = facilities.filter((f) => {
    if (categoryFilter !== 'all' && f.category !== categoryFilter) return false;
    if (searchTerm && !f.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="flex flex-col p-7 gap-5 h-[calc(100vh-76px)] overflow-hidden select-none antialiased max-w-[1440px] mx-auto">
      {/* Header and Filter Pills directly from Paper artboard 8-0 */}
      <div className="flex justify-between items-end shrink-0">
        <div className="flex flex-col gap-1">
          <h2 className="text-[28px] font-bold leading-tight text-black tracking-tight">
            स्थानीय सरकारी स्थान
          </h2>
          <p className="text-sm leading-[18px] text-muted">
            8 सुविधाएँ · सार्वजनिक स्थान; निवासी घरों के पिन नहीं
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex gap-1.5">
          {['all', 'शिक्षा', 'स्वास्थ्य', 'जल'].map((cat) => {
            const isSelected = categoryFilter === cat;
            const label = cat === 'all' ? 'सभी' : cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={cn(
                  'py-2 px-3.5 rounded-pill text-[13px] transition-all font-medium',
                  isSelected
                    ? 'bg-primary text-surface font-bold shadow-xs'
                    : 'bg-surface border border-solid border-border text-black hover:bg-[#F4F6F4]'
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Facility List (405px) on Left, Stylized Map Canvas on Right */}
      <div className="flex grow gap-4 overflow-hidden">
        {/* Left List Section directly from Paper artboard 8-0 */}
        <div className="w-[405px] min-w-[405px] flex flex-col rounded-md overflow-hidden shrink-0 bg-surface border border-solid border-border shadow-2xs">
          {/* Search Box */}
          <div className="p-3.5 border-b border-solid border-border bg-[#FAFBF9] flex items-center">
            <Search className="w-4 h-4 text-muted mr-2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="स्थान या सुविधा खोजें..."
              className="w-full text-[13px] bg-transparent focus:outline-none placeholder:text-muted"
            />
          </div>

          {/* List Items */}
          <div className="divide-y divide-border overflow-y-auto grow">
            {filteredFacilities.map((fac) => {
              const isSelected = fac.id === facility.id;
              return (
                <div
                  key={fac.id}
                  onClick={() => setSelectedFacilityId(fac.id)}
                  className={cn(
                    'flex p-3.5 gap-3 cursor-pointer transition-colors',
                    isSelected
                      ? 'bg-primary-soft border-l-4 border-l-primary'
                      : 'hover:bg-[#FAFBF9]'
                  )}
                >
                  {fac.imageUrl ? (
                    <div
                      className="w-[78px] h-[64px] rounded-[9px] shrink-0 bg-cover bg-center border border-border"
                      style={{
                        backgroundImage: `url(${fac.imageUrl})`,
                      }}
                    />
                  ) : (
                    <div className="w-[78px] h-[64px] rounded-[9px] shrink-0 bg-[#EAF0EC] flex items-center justify-center text-primary border border-border">
                      <Building className="w-6 h-6" />
                    </div>
                  )}

                  <div className="flex flex-col justify-center gap-0.5 grow">
                    <h4 className="text-sm font-bold leading-[18px] text-black line-clamp-1">
                      {fac.name}
                    </h4>
                    <span className="text-[12px] text-muted">
                      {fac.address} · {fac.category}
                    </span>
                    {fac.representativeImage && (
                      <span className="text-[11px] leading-[14px] text-terracotta font-medium">
                        प्रतिनिधि तस्वीर
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Map Canvas directly matching Paper artboard 8-0 geometry */}
        <div className="grow rounded-md overflow-hidden relative bg-[#EDE7D9] border border-solid border-border shadow-inner flex items-center justify-center">
          {/* Top-left Disclaimer Badge */}
          <div className="left-4 top-4 py-2 px-3 rounded-[9px] absolute bg-surface border border-solid border-border text-[12px] text-black shadow-xs z-20">
            रेखांकित सीमा केवल चित्रात्मक है—आधिकारिक नहीं
          </div>

          {/* Geographic SVG Ward Graphic */}
          <div className="relative w-full h-full flex items-center justify-center">
            {/* Organic Ward 14 Boundary Shape matching Paper geometry */}
            <div
              className="absolute w-[68%] h-[72%] bg-[#F7F3E7] border-[3px] border-dashed border-[#B89D6B] shadow-sm pointer-events-none"
              style={{
                borderRadius: '44% 56% 51% 49% / 48% 45% 55% 52%',
              }}
            />

            {/* Roads Layout */}
            <div
              className="absolute w-[75%] h-[18px] bg-[#D4C8B2] origin-top-left shadow-xs"
              style={{ transform: 'rotate(-8deg)' }}
            />
            <div
              className="absolute w-[18px] h-[75%] bg-[#D4C8B2] origin-top-left shadow-xs"
              style={{ transform: 'rotate(18deg)' }}
            />

            {/* Interactive Pins directly from Paper */}
            {/* Primary Civic Facility Pin (School) */}
            <button
              type="button"
              onClick={() => setSelectedFacilityId('fac-1')}
              className={cn(
                'absolute rounded-full bg-primary border-[4px] border-solid border-surface size-[30px] shadow-md transition-transform hover:scale-125 z-20',
                facility.id === 'fac-1' && 'ring-4 ring-primary/40 scale-110'
              )}
              style={{ left: '38%', top: '42%' }}
              title="राजकीय उच्च प्राथमिक विद्यालय"
            />

            {/* Terracotta Pin (Complaint location: Street light / pipe leak) */}
            <button
              type="button"
              onClick={() => alert('शिकायत पिन: MW-14205 (स्कूल मार्ग पानी पाइपलाइन रिसाव - अतिदेय)')}
              className="absolute rounded-full bg-terracotta border-[4px] border-solid border-surface size-[28px] shadow-md transition-transform hover:scale-125 z-20"
              style={{ left: '58%', top: '56%' }}
              title="शिकायत स्थल: स्कूल मार्ग पाइपलाइन"
            />

            {/* Warning Pin (Project location: PRJ-003 road improvement) */}
            <button
              type="button"
              onClick={() => alert('परियोजना पिन: PRJ-003 (स्कूल मार्ग सीसी सड़क सुधार - 68%)')}
              className="absolute rounded-full bg-warning border-[4px] border-solid border-surface size-[28px] shadow-md transition-transform hover:scale-125 z-20"
              style={{ left: '72%', top: '36%' }}
              title="विकास कार्य स्थल: सीसी सड़क सुधार"
            />

            {/* Additional Facility Pins */}
            <button
              type="button"
              onClick={() => setSelectedFacilityId('fac-2')}
              className={cn(
                'absolute rounded-full bg-primary border-[4px] border-solid border-surface size-[26px] shadow-md transition-transform hover:scale-125 z-20',
                facility.id === 'fac-2' && 'ring-4 ring-primary/40 scale-110'
              )}
              style={{ left: '50%', top: '64%' }}
              title="शहरी प्राथमिक स्वास्थ्य केंद्र"
            />

            <button
              type="button"
              onClick={() => setSelectedFacilityId('fac-3')}
              className={cn(
                'absolute rounded-full bg-primary border-[4px] border-solid border-surface size-[26px] shadow-md transition-transform hover:scale-125 z-20',
                facility.id === 'fac-3' && 'ring-4 ring-primary/40 scale-110'
              )}
              style={{ left: '68%', top: '48%' }}
              title="सार्वजनिक जल टंकी"
            />

            {/* Selected Node Inspection Card directly from Paper artboard 8-0 */}
            <div
              className="absolute p-3 rounded-sm bg-surface border border-solid border-border shadow-md z-30 flex flex-col gap-0.5 transition-all"
              style={{ left: '26%', top: '50%' }}
            >
              <h5 className="text-sm font-bold leading-[18px] text-black">
                {facility.name}
              </h5>
              <div className="text-[12px] text-muted">
                {facility.address} · {facility.timing}
              </div>
            </div>

            {/* Floating Legend directly from Paper artboard 8-0 */}
            <div className="right-4 bottom-4 flex p-3 rounded-sm gap-4 absolute bg-surface border border-solid border-border shadow-xs z-20 text-[12px]">
              <div className="text-black font-medium flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
                सुविधा
              </div>
              <div className="text-terracotta font-medium flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-terracotta inline-block" />
                शिकायत
              </div>
              <div className="text-warning font-medium flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-warning inline-block" />
                परियोजना
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

