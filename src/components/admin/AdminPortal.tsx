'use client';

import React from 'react';
import { useWard } from '@/context/WardContext';
import { AdminSidebar } from './AdminSidebar';
import { AdminTopBar } from './AdminTopBar';
import { AdminOverview } from './AdminOverview';
import { ComplaintManagement } from './ComplaintManagement';
import { ResidentVerificationView } from './ResidentVerification';
import { ProjectDetailView } from './ProjectDetail';
import { FacilitiesMapView } from './FacilitiesMap';
import { TEAM_CAPACITIES, EMERGENCY_CONTACTS, WARD_NOTICE } from '@/data/mock-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, PhoneCall, Bell, BarChart3, Settings, ShieldCheck, RefreshCw } from 'lucide-react';

export const AdminPortal: React.FC = () => {
  const { adminView, setAdminView, resetDemoData, complaints, stats } = useWard();

  const getPageTitle = () => {
    switch (adminView) {
      case 'overview':
        return 'अवलोकन';
      case 'complaints':
        return 'शिकायतें';
      case 'projects':
        return 'विकास कार्य';
      case 'verifications':
        return 'निवासी सत्यापन';
      case 'team':
        return 'टीम और कार्य';
      case 'contacts':
        return 'जरूरी नंबर व निर्देशिका';
      case 'facilities':
        return 'सरकारी स्थान व मानचित्र';
      case 'notices':
        return 'सूचनाएँ और सुझाव';
      case 'reports':
        return 'वार्ड रिपोर्ट व आँकड़े';
      case 'settings':
        return 'प्रशासनिक सेटिंग्स';
      default:
        return 'अवलोकन';
    }
  };

  const renderContent = () => {
    switch (adminView) {
      case 'overview':
        return <AdminOverview />;
      case 'complaints':
        return <ComplaintManagement />;
      case 'projects':
        return <ProjectDetailView />;
      case 'verifications':
        return <ResidentVerificationView />;
      case 'facilities':
        return <FacilitiesMapView />;

      case 'team':
        return (
          <div className="p-7 max-w-[1200px] mx-auto flex flex-col gap-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-black">वार्ड 14 कार्यदल एवं फील्ड स्टाफ</h2>
                <p className="text-sm text-muted">प्रत्येक टीम सदस्य की कार्यक्षमता और सक्रिय दायित्व</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TEAM_CAPACITIES.map((member) => (
                <div key={member.name} className="p-5 rounded-md bg-surface border border-border flex flex-col gap-3 shadow-2xs">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-soft text-primary font-bold flex items-center justify-center font-numeric">
                        {member.shortName.slice(0, 2)}
                      </div>
                      <div>
                        <h4 className="font-bold text-black">{member.name}</h4>
                        <span className="text-xs text-muted">{member.category}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border/80 text-sm">
                    <span className="text-muted">सक्रिय शिकायतें:</span>
                    <span className="font-bold font-numeric text-black">{member.activeCount}</span>
                  </div>
                  {member.overdueCount && (
                    <div className="flex items-center justify-between text-sm text-danger">
                      <span>अतिदेय टिकट:</span>
                      <span className="font-bold font-numeric">{member.overdueCount}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'contacts':
        return (
          <div className="p-7 max-w-[1000px] mx-auto flex flex-col gap-6">
            <div>
              <h2 className="text-2xl font-bold text-black">वार्ड निर्देशिका व आपातकालीन संपर्क</h2>
              <p className="text-sm text-muted">नागरिक सहायता व विभागीय संपर्क सूत्र</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EMERGENCY_CONTACTS.map((item, idx) => (
                <div key={idx} className="p-4 rounded-md bg-surface border border-border flex flex-col gap-2 shadow-2xs">
                  <h4 className="font-bold text-black">{item.title}</h4>
                  <p className="text-xs text-muted">{item.desc}</p>
                  <div className="mt-2 text-primary font-numeric font-bold text-base">
                    {item.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'notices':
        return (
          <div className="p-7 max-w-[1000px] mx-auto flex flex-col gap-6">
            <div>
              <h2 className="text-2xl font-bold text-black">सार्वजनिक सूचनाएँ व वार्ड बुलेटिन</h2>
              <p className="text-sm text-muted">नागरिकों को प्रदर्शित की जाने वाली दैनिक घोषणाएँ</p>
            </div>
            <div className="p-5 rounded-md bg-[#FFF9EE] border border-[#EAD9B8] flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Badge variant="warning">{WARD_NOTICE.category}</Badge>
                <span className="text-xs text-muted font-numeric">{WARD_NOTICE.date}</span>
              </div>
              <h4 className="text-lg font-bold text-[#6E4807]">{WARD_NOTICE.title}</h4>
              <p className="text-sm text-[#5F5647]">{WARD_NOTICE.content}</p>
            </div>
          </div>
        );

      case 'reports':
        return (
          <div className="p-7 max-w-[1200px] mx-auto flex flex-col gap-6">
            <div>
              <h2 className="text-2xl font-bold text-black">वार्ड 14 समग्र रिपोर्ट</h2>
              <p className="text-sm text-muted">नागरिक सेवा गुणवत्ता, SLA अनुपालन और समाधान दर</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-md bg-surface border border-border">
                <div className="text-2xl font-bold font-numeric text-black">{stats.total}</div>
                <div className="text-xs text-muted mt-1">कुल प्राप्त शिकायतें</div>
              </div>
              <div className="p-4 rounded-md bg-surface border border-border">
                <div className="text-2xl font-bold font-numeric text-primary">78%</div>
                <div className="text-xs text-muted mt-1">समयबद्ध निस्तारण दर</div>
              </div>
              <div className="p-4 rounded-md bg-surface border border-border">
                <div className="text-2xl font-bold font-numeric text-black">2.4 दिन</div>
                <div className="text-xs text-muted mt-1">औसत समाधान समय</div>
              </div>
              <div className="p-4 rounded-md bg-surface border border-border">
                <div className="text-2xl font-bold font-numeric text-warning">4.6 / 5</div>
                <div className="text-xs text-muted mt-1">नागरिक संतुष्टि रेटिंग</div>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="p-7 max-w-[900px] mx-auto flex flex-col gap-6">
            <div>
              <h2 className="text-2xl font-bold text-black">प्रशासनिक सेटिंग्स व डेमो विन्यास</h2>
              <p className="text-sm text-muted">वार्ड पैरामीटर और डेटा प्रबंधन</p>
            </div>
            <div className="p-5 rounded-md bg-surface border border-border flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-black">डेमो डेटा रीसेट करें</h4>
                  <p className="text-xs text-muted">सभी शिकायतों, प्रोजेक्ट और सत्यापन स्थिति को मूल पेपर प्रोटोटाइप में लौटाएँ</p>
                </div>
                <Button variant="outline" onClick={resetDemoData} className="flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4" />
                  डेटा रीसेट करें
                </Button>
              </div>
            </div>
          </div>
        );

      default:
        return <AdminOverview />;
    }
  };

  return (
    <div className="flex w-full min-h-screen bg-background text-black antialiased">
      {/* Sidebar (248px) directly from Paper design */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex flex-col grow overflow-hidden">
        <AdminTopBar title={getPageTitle()} />
        <main className="grow overflow-y-auto bg-background">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

