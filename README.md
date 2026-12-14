# मेरा वार्ड (Project Mera Ward) — Civic Service Portal

An interactive, bilingual civic governance and citizen service platform for **Ward 14, Phalodi (Rajasthan)**, built directly from the **Paper** design prototype.

---

## 🛠️ Technology Stack

| Technology | Role & Purpose |
|---|---|
| **TypeScript** | Strongly-typed interfaces for complaints, projects, verifications, and facilities |
| **React 19** | Component architecture, state transitions, interactive timeline & map |
| **Next.js 15 (App Router)** | Modern application structure, layout management, SSR/SSG compatibility |
| **Tailwind CSS** | Custom design system tokens (`--color-primary`, `--color-sandstone`, etc.) |
| **shadcn/ui** | Accessible, modular UI primitives (Buttons, Badges, Cards, Modals, Inputs) |

---

## 🎨 Design Tokens & Palette (Directly from Paper Prototype)

| Token Name | Hex / Value | Role |
|---|---|---|
| `--color-background` | `#F7F7F2` | Warm bone ground surface |
| `--color-surface` | `#FFFFFF` | Clean white card backgrounds |
| `--color-primary` | `#174C3C` | Deep civic green |
| `--color-primary-soft` | `#EAF3EE` | Soft mint accent |
| `--color-sandstone` | `#E8D8BE` | Desert sandstone accent |
| `--color-terracotta` | `#B85F42` | Heritage terracotta for civic tags |
| `--color-warning` | `#9A650B` | Alert & caution amber |
| `--color-danger` | `#B43C35` | Overdue ticket highlights |
| `--font-sans` | `Noto Sans Devanagari` | Native, readable Devanagari typography |
| `--font-numeric` | `Inter` | Clean tabular figures for IDs and metrics |

---

## 📱 Portals & Screens Implemented

### 1. नागरिक मोबाइल पोर्टल (Citizen Mobile Experience)
1. **Citizen Home (`CitizenHome.tsx`)**:
   - Ward banner: `मेरा वार्ड · वार्ड 14`, `नमस्ते, महेश जी`, verified resident badge (`✓ सत्यापित निवासी · फलोदी, राजस्थान`).
   - Hero action banner: `पानी, सड़क, सफाई या बिजली — समस्या दिखी? सीधे टीम तक पहुँचाएँ`.
   - Ward bulletin notice: Water supply maintenance advisory for Main Bazar.
   - Live complaints summary counter (`2 सक्रिय`, `5 समाधान`).
   - Ongoing development project card with live 68% progress bar and deadline.
   - Quick action shortcuts to Emergency Contacts and Public Facilities.
2. **Submit Complaint (`SubmitComplaint.tsx`)**:
   - Step indicator bar.
   - Category selector pills (`बिजली`, `पानी`, `सड़क`, `सफाई`, `नाली`).
   - Title & description inputs with Hindi placeholders.
   - Mohalla & landmark locality fields (`शांति नगर`, `हनुमान मंदिर`).
   - Location pin mockup & photo attachment guidance.
   - Instant submission linking directly to the real-time tracking screen.
3. **Complaint Tracking (`ComplaintTracking.tsx`)**:
   - Ticket identifier (`MW-14218`), category pill, status badges.
   - Assigned officer: `रवि चौधरी · फील्ड टीम`, target date `8 Nov 2026`.
   - Chronological audit progress timeline:
     - `टीम को कार्य सौंपा गया` (5 Nov · 10:35)
     - `निरीक्षण पूरा` (4 Nov · 17:20)
     - `शिकायत प्राप्त हुई` (2 Nov · 19:08)
   - Ticket selector to switch between active complaints.
4. **Services & Helplines (`CitizenServices.tsx`)**:
   - Emergency directory (Councillor office, PHED water helpline, Electricity DISCOM, Municipal sanitation).
   - Citizen privacy protection disclaimer.

### 2. प्रशासनिक डेस्कटॉप पोर्टल (Admin Desktop Experience)
1. **Admin Overview (`AdminOverview.tsx`)**:
   - Workspace summary: `आज का कार्यक्षेत्र`.
   - 5 KPI metric cards: `24 कुल`, `15 सक्रिय`, `7 समाधान`, `4 अतिदेय (Overdue)`, `3 सत्यापन लंबित`.
   - Priority complaints table with status indicators.
   - Category workload distribution bar chart (`सफाई: 7`, `पानी: 5`, `बिजली: 4`, `सड़क: 3`).
   - Field team capacity overview (`रवि चौधरी`, `कविता सोलंकी`, `अनिल पंवार`).
   - Active development project widget & recent activity feed.
2. **Complaint Management (`ComplaintManagement.tsx`)**:
   - Comprehensive complaints table with category, status, and mohalla filters.
   - 472px slide-in inspection drawer for selected ticket (`MW-14218`).
   - Public updates composer, internal notes tab, and audit history.
3. **Resident Verification (`ResidentVerification.tsx`)**:
   - Pending applications list (`RV-008 पूजा S.`, `RV-007`, `RV-006`).
   - Applicant submitted address and GPS disclosure card.
   - Document verification preview box.
   - Decision controls: `कारण सहित अस्वीकार`, `और जानकारी माँगें`, `निवासी मंजूर करें`.
4. **Project Detail (`ProjectDetail.tsx`)**:
   - PRJ-003: `स्कूल मार्ग सीसी सड़क सुधार`.
   - Budget matrix: Proposed (`₹18.40 लाख`), Approved (`₹18.40 लाख`), Recorded spent (`₹11.20 लाख`).
   - Milestones checklist (`सर्वे`, `बेस तैयारी`, `सीमेंट ढलाई`, `किनारे व सफाई`).
   - Chronological public updates log.
5. **Facilities Map + List (`FacilitiesMap.tsx`)**:
   - 405px facilities sidebar (`राजकीय उच्च प्राथमिक विद्यालय`, `शहरी PHC`, `जल टंकी`, `वार्ड सेवा केंद्र`).
   - Stylized organic SVG Ward 14 boundary canvas with roads and interactive pins for Facilities (green), Complaints (terracotta), and Projects (warning amber).

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v24.16.0)
- npm or yarn

### Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

Use the floating **Mode Switcher** in the top-right corner to toggle between:
- 📱 **नागरिक दृश्य (Citizen Mobile)** (with optional phone bezel frame)
- 💻 **प्रशासनिक दृश्य (Admin Desktop)**
- 🔄 **डेटा रीसेट (Reset Demo Data)**

