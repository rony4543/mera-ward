export type ComplaintCategory = 'बिजली' | 'पानी' | 'सड़क' | 'सफाई' | 'नाली';

export type ComplaintStatus =
  | 'काम जारी'
  | 'प्राप्त'
  | 'अतिदेय'
  | 'समाधान'
  | 'दोबारा खुली'
  | 'तत्काल';

export type ComplaintPriority = 'सामान्य' | 'उच्च' | 'तत्काल';

export interface ComplaintUpdate {
  id: string;
  title: string;
  note: string;
  time: string;
  type?: 'assigned' | 'inspected' | 'received' | 'completed' | 'general';
}

export interface InternalNote {
  id: string;
  author: string;
  note: string;
  time: string;
}

export interface Complaint {
  id: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  mohalla: string;
  landmark: string;
  status: ComplaintStatus;
  priority: ComplaintPriority;
  assignedTo: {
    name: string;
    role: string;
    shortName: string;
  };
  targetDate: string;
  targetDateShort: string;
  createdAt: string;
  citizen: {
    name: string;
    verified: boolean;
    phoneMasked: string;
  };
  photoUrl?: string;
  updates: ComplaintUpdate[];
  internalNotes: InternalNote[];
}

export interface ProjectMilestone {
  id: string;
  title: string;
  date: string;
  status: 'completed' | 'in_progress' | 'pending';
}

export interface ProjectPublicUpdate {
  id: string;
  date: string;
  content: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  team: string;
  location: string;
  progress: number;
  targetDate: string;
  proposedBudget: string;
  approvedBudget: string;
  spentBudget: string;
  imageUrl: string;
  milestones: ProjectMilestone[];
  publicUpdates: ProjectPublicUpdate[];
}

export interface ResidentVerification {
  id: string;
  applicantName: string;
  username: string;
  phoneMasked: string;
  mohalla: string;
  time: string;
  status: 'pending' | 'approved' | 'rejected' | 'info_requested';
  statusLabel: string;
  submittedAddress: string;
  locationInfo: string;
  reviewNotes: string;
  documentType: string;
}

export interface CivicFacility {
  id: string;
  name: string;
  category: 'शिक्षा' | 'स्वास्थ्य' | 'जल' | 'प्रशासन' | 'बाल सेवा';
  address: string;
  timing: string;
  imageUrl?: string;
  mapPin: {
    x: number; // percentage in svg
    y: number; // percentage in svg
    type: 'facility' | 'complaint' | 'project';
  };
  representativeImage?: boolean;
}

export interface WardNotice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
}

export interface TeamMemberCapacity {
  name: string;
  shortName: string;
  activeCount: number;
  overdueCount?: number;
  category: string;
}

