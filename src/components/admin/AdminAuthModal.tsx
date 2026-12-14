'use client';

import React, { useState } from 'react';
import { useWard } from '@/context/WardContext';
import { Button } from '@/components/ui/button';
import {
  ShieldCheck,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  X,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

export const AdminAuthModal: React.FC = () => {
  const { isAdminAuthModalOpen, setIsAdminAuthModalOpen, loginAdmin } = useWard();

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isAdminAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const success = loginAdmin(password);
    if (success) {
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setPassword('');
      }, 500);
    } else {
      setError('अमान्य पासवर्ड! कृपया सही एडमिन पासवर्ड दर्ज करें (सुझाव: admin123)।');
    }
  };

  const handleAutofill = () => {
    setPassword('admin123');
    setError('');
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs select-none font-sans animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-surface rounded-2xl border border-border shadow-2xl overflow-hidden flex flex-col">
        {/* Top Header with Blue Badge & Shield */}
        <div className="bg-gradient-to-r from-primary via-[#1D5E4B] to-primary p-6 text-surface relative">
          <button
            type="button"
            onClick={() => {
              setIsAdminAuthModalOpen(false);
              setError('');
              setPassword('');
            }}
            className="absolute top-4 right-4 text-surface/80 hover:text-surface p-1 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-surface/15 backdrop-blur-md flex items-center justify-center border border-white/20 text-[#60A5FA] shadow-inner">
              <ShieldCheck className="w-7 h-7 text-[#60A5FA]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-[12px] font-semibold text-[#A7F3D0] uppercase tracking-wider">
                  वार्ड 14 प्रशासनिक केंद्र
                </span>
                <span className="bg-[#3B82F6] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                  ✓ Verified
                </span>
              </div>
              <h3 className="text-xl font-bold text-surface tracking-tight mt-0.5">
                एडमिन प्रमाणीकरण
              </h3>
            </div>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          <p className="text-xs text-muted leading-relaxed">
            यह प्रशासनिक डैशबोर्ड केवल अधिकृत वार्ड अधिकारियों (पार्षद / मुख्य एडमिन) के लिए है। कृपया अपना सुरक्षा पासवर्ड दर्ज करें:
          </p>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-black flex items-center justify-between">
              <span>एडमिन पासवर्ड</span>
              <button
                type="button"
                onClick={handleAutofill}
                className="text-[11px] text-[#2563EB] hover:underline font-semibold flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                ऑटो-फिल पासवर्ड (admin123)
              </button>
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError('');
                }}
                placeholder="पासवर्ड दर्ज करें…"
                autoFocus
                required
                className="w-full h-11 pl-3.5 pr-10 rounded-sm border border-border bg-surface text-sm text-black placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary font-sans"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-black p-1"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            {error && (
              <div className="flex items-center gap-1.5 text-xs text-danger font-medium mt-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Password Manager Mockup Card */}
          <div className="p-3.5 rounded-xl bg-[#F4F7F4] border border-border/80 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-muted flex items-center gap-1">
                <KeyRound className="w-3.5 h-3.5 text-primary" />
                सुरक्षित क्रेडेंशियल मैनेजर
              </span>
              <span className="text-[10px] text-primary font-bold bg-primary-soft px-2 py-0.5 rounded-full">
                डेमो सक्रिय
              </span>
            </div>

            <div className="text-xs text-black space-y-0.5">
              <div>
                <span className="text-muted">उपयोगकर्ता: </span>
                <span className="font-semibold">सीमा राठौड़ (SR)</span>
              </div>
              <div>
                <span className="text-muted">डेमो पासकोड: </span>
                <code className="bg-white px-1.5 py-0.5 rounded border border-border font-numeric font-bold text-primary">
                  admin123
                </code>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2.5 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsAdminAuthModalOpen(false);
                setError('');
                setPassword('');
              }}
              className="grow basis-0 text-xs h-11"
            >
              रद्द करें
            </Button>
            <Button
              type="submit"
              className="grow basis-0 text-xs font-bold h-11 bg-primary hover:bg-primary/95 text-surface"
            >
              {isSuccess ? 'प्रवेश अधिकृत किया जा रहा है…' : 'एडमिन डैशबोर्ड खोलें →'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

