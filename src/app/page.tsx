'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { CitizenPortal } from '@/components/citizen/CitizenPortal';
import { AdminPortal } from '@/components/admin/AdminPortal';

export default function Home() {
  const { currentPortal } = useWard();

  return (
    <div className="min-h-screen bg-background">
      {currentPortal === 'citizen' ? <CitizenPortal /> : <AdminPortal />}
    </div>
  );
}

