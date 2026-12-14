'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import {
  Complaint,
  Project,
  ResidentVerification,
  CivicFacility,
  ComplaintStatus,
  ComplaintPriority,
} from '@/types';
import {
  INITIAL_COMPLAINTS,
  INITIAL_PROJECT,
  INITIAL_VERIFICATIONS,
  INITIAL_FACILITIES,
} from '@/data/mock-data';

interface WardContextType {
  // Navigation & Mode
  currentPortal: 'citizen' | 'admin';
  setCurrentPortal: (portal: 'citizen' | 'admin') => void;
  citizenView: 'home' | 'submit' | 'tracking' | 'services';
  setCitizenView: (view: 'citizenView' extends string ? 'home' | 'submit' | 'tracking' | 'services' : never) => void;
  adminView:
    | 'overview'
    | 'complaints'
    | 'projects'
    | 'verifications'
    | 'team'
    | 'contacts'
    | 'facilities'
    | 'notices'
    | 'reports'
    | 'settings';
  setAdminView: (view: string) => void;
  isMobilePhoneFrame: boolean;
  setIsMobilePhoneFrame: (val: boolean) => void;

  // Admin Auth & Modal
  isAdminAuthenticated: boolean;
  isAdminAuthModalOpen: boolean;
  setIsAdminAuthModalOpen: (open: boolean) => void;
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;

  // Complaints
  complaints: Complaint[];
  activeComplaintId: string;
  setActiveComplaintId: (id: string) => void;
  selectedComplaint: Complaint | undefined;
  addComplaint: (data: {
    category: Complaint['category'];
    title: string;
    description: string;
    mohalla: string;
    landmark: string;
    photoUrl?: string;
  }) => string;
  updateComplaintStatus: (
    id: string,
    status: ComplaintStatus,
    note?: string,
    assignedTo?: string,
    priority?: ComplaintPriority
  ) => void;
  addInternalNote: (id: string, note: string) => void;

  // Project
  project: Project;
  updateProjectProgress: (progress: number, note?: string) => void;

  // Resident Verifications
  verifications: ResidentVerification[];
  selectedVerificationId: string;
  setSelectedVerificationId: (id: string) => void;
  selectedVerification: ResidentVerification | undefined;
  approveVerification: (id: string) => void;
  rejectVerification: (id: string, reason?: string) => void;
  requestVerificationInfo: (id: string) => void;

  // Facilities
  facilities: CivicFacility[];
  selectedFacilityId: string;
  setSelectedFacilityId: (id: string) => void;
  selectedFacility: CivicFacility | undefined;

  // Search & Filters
  globalSearch: string;
  setGlobalSearch: (q: string) => void;

  // Stats
  stats: {
    total: number;
    active: number;
    resolved: number;
    overdue: number;
    pendingVerifications: number;
  };

  // Quick Action Dialogs
  isNewActionModalOpen: boolean;
  setIsNewActionModalOpen: (open: boolean) => void;
  resetDemoData: () => void;
}

const WardContext = createContext<WardContextType | undefined>(undefined);

export const WardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPortal, setCurrentPortal] = useState<'citizen' | 'admin'>('citizen');
  const [citizenView, setCitizenView] = useState<'home' | 'submit' | 'tracking' | 'services'>('home');
  const [adminView, setAdminView] = useState<string>('overview');
  const [isMobilePhoneFrame, setIsMobilePhoneFrame] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAdminAuthModalOpen, setIsAdminAuthModalOpen] = useState(false);

  const [complaints, setComplaints] = useState<Complaint[]>(INITIAL_COMPLAINTS);
  const [activeComplaintId, setActiveComplaintId] = useState<string>('MW-14218');

  const [project, setProject] = useState<Project>(INITIAL_PROJECT);

  const [verifications, setVerifications] = useState<ResidentVerification[]>(INITIAL_VERIFICATIONS);
  const [selectedVerificationId, setSelectedVerificationId] = useState<string>('RV-008');

  const [facilities] = useState<CivicFacility[]>(INITIAL_FACILITIES);
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>('fac-1');

  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [isNewActionModalOpen, setIsNewActionModalOpen] = useState(false);

  const selectedComplaint = useMemo(() => {
    return complaints.find((c) => c.id === activeComplaintId) || complaints[0];
  }, [complaints, activeComplaintId]);

  const selectedVerification = useMemo(() => {
    return verifications.find((v) => v.id === selectedVerificationId) || verifications[0];
  }, [verifications, selectedVerificationId]);

  const selectedFacility = useMemo(() => {
    return facilities.find((f) => f.id === selectedFacilityId) || facilities[0];
  }, [facilities, selectedFacilityId]);

  const stats = useMemo(() => {
    const total = complaints.length;
    const active = complaints.filter(
      (c) => c.status === 'काम जारी' || c.status === 'प्राप्त' || c.status === 'दोबारा खुली' || c.status === 'तत्काल'
    ).length;
    const resolved = complaints.filter((c) => c.status === 'समाधान').length;
    const overdue = complaints.filter((c) => c.status === 'अतिदेय').length;
    const pendingVerifications = verifications.filter((v) => v.status === 'pending').length;

    return { total, active, resolved, overdue, pendingVerifications };
  }, [complaints, verifications]);

  const addComplaint = (data: {
    category: Complaint['category'];
    title: string;
    description: string;
    mohalla: string;
    landmark: string;
    photoUrl?: string;
  }) => {
    const newId = `MW-142${20 + complaints.length}`;
    const newComplaint: Complaint = {
      id: newId,
      title: data.title,
      description: data.description,
      category: data.category,
      mohalla: data.mohalla || 'शांति नगर',
      landmark: data.landmark || 'वार्ड 14',
      status: 'प्राप्त',
      priority: 'सामान्य',
      assignedTo: {
        name: 'रवि चौधरी',
        role: 'फील्ड टीम',
        shortName: 'रवि C.',
      },
      targetDate: '10 Nov 2026',
      targetDateShort: '10 नव.',
      createdAt: 'आज · अभी',
      citizen: {
        name: 'महेश K.',
        verified: true,
        phoneMasked: '•••• 9142',
      },
      photoUrl: data.photoUrl,
      updates: [
        {
          id: `u-${Date.now()}`,
          title: 'शिकायत प्राप्त हुई',
          note: 'टिकट बनाया गया और प्राथमिक समीक्षा के लिए वार्ड टीम को भेजा गया।',
          time: 'आज · अभी',
          type: 'received',
        },
      ],
      internalNotes: [],
    };

    setComplaints((prev) => [newComplaint, ...prev]);
    setActiveComplaintId(newId);
    setCitizenView('tracking');
    return newId;
  };

  const updateComplaintStatus = (
    id: string,
    status: ComplaintStatus,
    note?: string,
    assignedToName?: string,
    priority?: ComplaintPriority
  ) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;

        const updatedUpdates = [...c.updates];
        if (note) {
          updatedUpdates.unshift({
            id: `u-${Date.now()}`,
            title: `स्थिति बदलकर '${status}' की गई`,
            note: note,
            time: 'आज · अभी',
            type: status === 'समाधान' ? 'completed' : 'inspected',
          });
        }

        let assignedTo = c.assignedTo;
        if (assignedToName) {
          assignedTo = {
            name: assignedToName,
            role: 'वार्ड फील्ड सहायक',
            shortName: `${assignedToName.split(' ')[0]} ${assignedToName.split(' ')[1]?.[0] || ''}.`,
          };
        }

        return {
          ...c,
          status,
          priority: priority || c.priority,
          assignedTo,
          updates: updatedUpdates,
        };
      })
    );
  };

  const addInternalNote = (id: string, noteText: string) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        return {
          ...c,
          internalNotes: [
            {
              id: `in-${Date.now()}`,
              author: 'सीमा राठौड़ (मुख्य एडमिन)',
              note: noteText,
              time: 'आज · अभी',
            },
            ...c.internalNotes,
          ],
        };
      })
    );
  };

  const updateProjectProgress = (progress: number, note?: string) => {
    setProject((prev) => {
      const publicUpdates = [...prev.publicUpdates];
      if (note) {
        publicUpdates.unshift({
          id: `pu-${Date.now()}`,
          date: 'आज',
          content: note,
        });
      }
      return {
        ...prev,
        progress,
        publicUpdates,
      };
    });
  };

  const approveVerification = (id: string) => {
    setVerifications((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, status: 'approved', statusLabel: 'सत्यापित निवासी' } : v
      )
    );
  };

  const rejectVerification = (id: string, reason?: string) => {
    setVerifications((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              status: 'rejected',
              statusLabel: 'अस्वीकृत',
              reviewNotes: reason || 'कागजात अस्पष्ट या अपर्याप्त पाए गए।',
            }
          : v
      )
    );
  };

  const requestVerificationInfo = (id: string) => {
    setVerifications((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              status: 'info_requested',
              statusLabel: 'जानकारी अपेक्षित',
              reviewNotes: 'नागरिक को आवासीय दस्तावेज दोबारा अपलोड करने का संदेश भेजा गया।',
            }
          : v
      )
    );
  };

  const loginAdmin = (password: string) => {
    // Accepted passwords for the admin center
    const validPasswords = ['admin123', 'ward14', '1234', 'admin'];
    if (validPasswords.includes(password.trim().toLowerCase())) {
      setIsAdminAuthenticated(true);
      setCurrentPortal('admin');
      setIsAdminAuthModalOpen(false);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    setCurrentPortal('citizen');
  };

  const resetDemoData = () => {
    setComplaints(INITIAL_COMPLAINTS);
    setProject(INITIAL_PROJECT);
    setVerifications(INITIAL_VERIFICATIONS);
    setActiveComplaintId('MW-14218');
    setSelectedVerificationId('RV-008');
    setSelectedFacilityId('fac-1');
    setIsAdminAuthenticated(false);
  };

  return (
    <WardContext.Provider
      value={{
        currentPortal,
        setCurrentPortal,
        citizenView,
        setCitizenView: (v) => setCitizenView(v as 'home' | 'submit' | 'tracking' | 'services'),
        adminView: adminView as any,
        setAdminView,
        isMobilePhoneFrame,
        setIsMobilePhoneFrame,
        isAdminAuthenticated,
        isAdminAuthModalOpen,
        setIsAdminAuthModalOpen,
        loginAdmin,
        logoutAdmin,
        complaints,
        activeComplaintId,
        setActiveComplaintId,
        selectedComplaint,
        addComplaint,
        updateComplaintStatus,
        addInternalNote,
        project,
        updateProjectProgress,
        verifications,
        selectedVerificationId,
        setSelectedVerificationId,
        selectedVerification,
        approveVerification,
        rejectVerification,
        requestVerificationInfo,
        facilities,
        selectedFacilityId,
        setSelectedFacilityId,
        selectedFacility,
        globalSearch,
        setGlobalSearch,
        stats,
        isNewActionModalOpen,
        setIsNewActionModalOpen,
        resetDemoData,
      }}
    >
      {children}
    </WardContext.Provider>
  );
};

export const useWard = () => {
  const context = useContext(WardContext);
  if (!context) {
    throw new Error('useWard must be used within a WardProvider');
  }
  return context;
};

