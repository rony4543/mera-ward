import {
  Complaint,
  Project,
  ResidentVerification,
  CivicFacility,
  WardNotice,
  TeamMemberCapacity,
} from '@/types';

export const INITIAL_COMPLAINTS: Complaint[] = [
  {
    id: 'MW-14218',
    title: 'गली नंबर 4 की स्ट्रीट लाइट बंद है',
    description: 'पिछले तीन दिनों से लाइट बंद है। रात में मोड़ पर अंधेरा रहता है।',
    category: 'बिजली',
    mohalla: 'शांति नगर',
    landmark: 'हनुमान मंदिर के पास',
    status: 'काम जारी',
    priority: 'सामान्य',
    assignedTo: {
      name: 'रवि चौधरी',
      role: 'फील्ड टीम',
      shortName: 'रवि C.',
    },
    targetDate: '8 Nov 2026',
    targetDateShort: '8 नव.',
    createdAt: '2 Nov 2026, 19:08',
    citizen: {
      name: 'महेश K.',
      verified: true,
      phoneMasked: '•••• 9142',
    },
    photoUrl: '/placeholder-light.jpg',
    updates: [
      {
        id: 'u1',
        title: 'टीम को कार्य सौंपा गया',
        note: 'रवि जी आज शाम स्थल की जाँच करेंगे।',
        time: '5 Nov · 10:35',
        type: 'assigned',
      },
      {
        id: 'u2',
        title: 'निरीक्षण पूरा',
        note: 'बल्ब और फिटिंग बदलने की आवश्यकता मिली।',
        time: '4 Nov · 17:20',
        type: 'inspected',
      },
      {
        id: 'u3',
        title: 'शिकायत प्राप्त हुई',
        note: 'टिकट बनाया गया और प्राथमिकता सामान्य रखी गई।',
        time: '2 Nov · 19:08',
        type: 'received',
      },
    ],
    internalNotes: [
      {
        id: 'in1',
        author: 'सीमा राठौड़',
        note: 'इलेक्ट्रीशियन टीम को 8 वाट की 2 नई एलईडी किट ले जाने को कहा गया।',
        time: '5 Nov 10:40',
      },
    ],
  },
  {
    id: 'MW-14205',
    title: 'स्कूल मार्ग पर पानी की पाइपलाइन में रिसाव',
    description: 'मेन पाइपलाइन से तेज रिसाव हो रहा है। सड़क पर कीचड़ जमा है।',
    category: 'पानी',
    mohalla: 'स्कूल मार्ग',
    landmark: 'प्राथमिक विद्यालय के सामने',
    status: 'अतिदेय',
    priority: 'तत्काल',
    assignedTo: {
      name: 'अनिल पंवार',
      role: 'जल आपूर्ति सहायक',
      shortName: 'अनिल P.',
    },
    targetDate: '3 Nov 2026',
    targetDateShort: '3 नव.',
    createdAt: '31 Oct 2026, 11:20',
    citizen: {
      name: 'सुरेश गहलोत',
      verified: true,
      phoneMasked: '•••• 7610',
    },
    updates: [
      {
        id: 'u4',
        title: 'अतिदेय चेतावनी',
        note: 'पाइपलाइन वाल्व के स्पेयर पार्ट्स मिलने में देरी। टीम को आज हर हाल में रिपेयर करने के निर्देश दिए गए।',
        time: '4 Nov · 18:00',
        type: 'general',
      },
      {
        id: 'u5',
        title: 'प्राथमिक मुआयना',
        note: 'मुख्य जोड़ पर लीकेज चिह्नित किया गया।',
        time: '1 Nov · 14:15',
        type: 'inspected',
      },
    ],
    internalNotes: [
      {
        id: 'in2',
        author: 'अनिल पंवार',
        note: 'सड़क की खुदाई हेतु पीडब्ल्यूडी समन्वय आवश्यक है।',
        time: '2 Nov 16:30',
      },
    ],
  },
  {
    id: 'MW-14211',
    title: 'मुख्य बाजार में कचरा उठाने की आवश्यकता',
    description: 'सब्जी मंडी कॉर्नर पर कचरा पात्र 2 दिनों से खाली नहीं हुआ।',
    category: 'सफाई',
    mohalla: 'मुख्य बाजार',
    landmark: 'सब्जी मंडी चौक',
    status: 'प्राप्त',
    priority: 'उच्च',
    assignedTo: {
      name: 'कविता सोलंकी',
      role: 'स्वच्छता सुपरवाइजर',
      shortName: 'कविता S.',
    },
    targetDate: '5 Nov 2026',
    targetDateShort: 'आज',
    createdAt: '4 Nov 2026, 08:30',
    citizen: {
      name: 'दिनेश जी',
      verified: true,
      phoneMasked: '•••• 3819',
    },
    updates: [
      {
        id: 'u6',
        title: 'सफाई वाहन रवाना',
        note: 'दोपहर 2 बजे के रूट में बाजार का कचरा पात्र खाली कराया जाएगा।',
        time: '5 Nov · 09:10',
        type: 'assigned',
      },
    ],
    internalNotes: [],
  },
  {
    id: 'MW-14202',
    title: 'रामदेव कॉलोनी में नाली की सफाई',
    description: 'बारिश के बाद नाली ब्लॉक हो गई है जिससे पानी सड़क पर आ रहा है।',
    category: 'नाली',
    mohalla: 'रामदेव कॉलोनी',
    landmark: 'चौपाल के निकट',
    status: 'दोबारा खुली',
    priority: 'सामान्य',
    assignedTo: {
      name: 'रवि चौधरी',
      role: 'फील्ड टीम',
      shortName: 'रवि C.',
    },
    targetDate: '7 Nov 2026',
    targetDateShort: '7 नव.',
    createdAt: '28 Oct 2026, 16:45',
    citizen: {
      name: 'कमला देवी',
      verified: true,
      phoneMasked: '•••• 5521',
    },
    updates: [
      {
        id: 'u7',
        title: 'नागरिक द्वारा पुनः खोला गया',
        note: 'नागरिक ने सूचना दी कि सिल्ट पूरी तरह नहीं निकाली गई थी।',
        time: '3 Nov · 11:00',
        type: 'general',
      },
    ],
    internalNotes: [
      {
        id: 'in3',
        author: 'रवि चौधरी',
        note: 'अतिरिक्त लेबर के साथ कल सुबह 8 बजे पुनः सफाई की जाएगी।',
        time: '3 Nov 14:00',
      },
    ],
  },
];

export const INITIAL_PROJECT: Project = {
  id: 'PRJ-003',
  title: 'स्कूल मार्ग सीसी सड़क सुधार',
  category: 'सड़क',
  team: 'लोक निर्माण टीम',
  location: 'स्कूल मार्ग',
  progress: 68,
  targetDate: '18 Nov 2026',
  proposedBudget: '₹18.40 लाख',
  approvedBudget: '₹18.40 लाख',
  spentBudget: '₹11.20 लाख',
  imageUrl: 'https://app.paper.design/file-assets/01M6NHBCMPCB9KW0P5EJ614TK0/192AXXS9AECWMA32PK2GYPD7V0.jpg',
  milestones: [
    {
      id: 'm1',
      title: 'सर्वे और माप',
      date: '22 Oct',
      status: 'completed',
    },
    {
      id: 'm2',
      title: 'बेस तैयारी',
      date: '30 Oct',
      status: 'completed',
    },
    {
      id: 'm3',
      title: 'सीमेंट ढलाई',
      date: 'काम जारी',
      status: 'in_progress',
    },
    {
      id: 'm4',
      title: 'किनारे और सफाई',
      date: '15 Nov',
      status: 'pending',
    },
  ],
  publicUpdates: [
    {
      id: 'pu1',
      date: '4 नवम्बर',
      content: '120 मीटर हिस्से की ढलाई पूरी। अगले 48 घंटे रास्ता बंद रहेगा।',
    },
    {
      id: 'pu2',
      date: '30 अक्टूबर',
      content: 'बेस सामग्री की गुणवत्ता जाँच पूरी।',
    },
  ],
};

export const INITIAL_VERIFICATIONS: ResidentVerification[] = [
  {
    id: 'RV-008',
    applicantName: 'पूजा S.',
    username: 'pooja.s',
    phoneMasked: '•••• 4382',
    mohalla: 'शांति नगर',
    time: 'आज 09:12',
    status: 'pending',
    statusLabel: 'मैन्युअल समीक्षा',
    submittedAddress: 'मकान 18, गली 3, शांति नगर, फलोदी\nपहचान स्थल: बालाजी किराना',
    locationInfo: 'स्थान अनुमति नहीं दी गई\nGPS को निवास प्रमाण नहीं माना गया।',
    reviewNotes: 'दस्तावेज़ पर शांति नगर का पता पढ़ा जा रहा है। नाम आवेदन से मेल खाता है।',
    documentType: 'काल्पनिक नमूना दस्तावेज़ · मान्य पहचान नहीं',
  },
  {
    id: 'RV-007',
    applicantName: 'राम K.',
    username: 'ram.kumar',
    phoneMasked: '•••• 8821',
    mohalla: 'रामदेव कॉलोनी',
    time: '4 नव.',
    status: 'pending',
    statusLabel: 'समीक्षाधीन',
    submittedAddress: 'मकान 42, मेन रोड, रामदेव कॉलोनी, फलोदी\nपहचान स्थल: सामुदायिक भवन',
    locationInfo: 'वार्ड 14 सीमा के अंदर मान्य निर्देशांक मिले।',
    reviewNotes: 'बिजली बिल संलग्न किया गया है। बिल संख्या सत्यापित की जा रही है।',
    documentType: 'बिजली बिल प्रतिलिपि (डेमो)',
  },
  {
    id: 'RV-006',
    applicantName: 'नीलम P.',
    username: 'neelam.p',
    phoneMasked: '•••• 1944',
    mohalla: 'मुख्य बाजार',
    time: '3 नव.',
    status: 'pending',
    statusLabel: 'समीक्षाधीन',
    submittedAddress: 'दुकान 12, कपड़ा बाजार, मुख्य बाजार, फलोदी',
    locationInfo: 'व्यावसायिक परिसर; आवासीय पते की पुष्टि अपेक्षित।',
    reviewNotes: 'आवासीय प्रमाण पत्र हेतु अतिरिक्त जानकारी माँगी गई।',
    documentType: 'नगर पालिका व्यापार पंजीयन (डेमो)',
  },
];

export const INITIAL_FACILITIES: CivicFacility[] = [
  {
    id: 'fac-1',
    name: 'राजकीय उच्च प्राथमिक विद्यालय',
    category: 'शिक्षा',
    address: 'स्कूल मार्ग',
    timing: '08:00 – 14:00',
    imageUrl: 'https://app.paper.design/file-assets/01M6NHBCMPCB9KW0P5EJ614TK0/1EKZADAGG3F2MZCHRWVMNAP05H.jpg',
    mapPin: { x: 38, y: 44, type: 'facility' },
    representativeImage: true,
  },
  {
    id: 'fac-2',
    name: 'शहरी प्राथमिक स्वास्थ्य केंद्र',
    category: 'स्वास्थ्य',
    address: 'मुख्य बाजार',
    timing: '09:00 – 17:00 (आपातकालीन 24x7)',
    mapPin: { x: 62, y: 55, type: 'facility' },
  },
  {
    id: 'fac-3',
    name: 'सार्वजनिक जल टंकी',
    category: 'जल',
    address: 'रामदेव कॉलोनी',
    timing: 'सप्लाई समय: प्रातः 06:00 – 08:00',
    mapPin: { x: 78, y: 38, type: 'facility' },
  },
  {
    id: 'fac-4',
    name: 'वार्ड सेवा केंद्र',
    category: 'प्रशासन',
    address: 'शांति नगर',
    timing: '10:00 – 17:00 (सोम–शनि)',
    mapPin: { x: 48, y: 65, type: 'facility' },
  },
  {
    id: 'fac-5',
    name: 'आंगनवाड़ी केंद्र 14-A',
    category: 'बाल सेवा',
    address: 'स्कूल मार्ग',
    timing: '09:00 – 13:00',
    mapPin: { x: 32, y: 36, type: 'facility' },
  },
];

export const WARD_NOTICE: WardNotice = {
  id: 'notice-1',
  title: 'आज की सूचना',
  content: 'मुख्य बाजार में जल लाइन मरम्मत के कारण शाम 4–6 बजे आपूर्ति प्रभावित रहेगी।',
  date: '5 नवम्बर 2026',
  category: 'जल आपूर्ति',
};

export const TEAM_CAPACITIES: TeamMemberCapacity[] = [
  {
    name: 'रवि चौधरी',
    shortName: 'रवि C.',
    activeCount: 6,
    category: 'बिजली / सामान्य',
  },
  {
    name: 'कविता सोलंकी',
    shortName: 'कविता S.',
    activeCount: 5,
    category: 'सफाई / ठोस अपशिष्ट',
  },
  {
    name: 'अनिल पंवार',
    shortName: 'अनिल P.',
    activeCount: 4,
    overdueCount: 2,
    category: 'जल आपूर्ति',
  },
];

export const CATEGORY_STATISTICS = [
  { name: 'सफाई', count: 7, percentage: 78, color: '#174C3C' },
  { name: 'पानी', count: 5, percentage: 56, color: '#6C8F82' },
  { name: 'बिजली', count: 4, percentage: 44, color: '#E8D8BE' },
  { name: 'सड़क', count: 3, percentage: 33, color: '#B85F42' },
];

export const EMERGENCY_CONTACTS = [
  { title: 'वार्ड पार्षद कार्यालय', phone: '02925-224114', desc: 'कार्य दिवस 10 AM - 5 PM' },
  { title: 'जलदाय विभाग (PHED) कंट्रोल रूम', phone: '1800-180-6088', desc: 'पेयजल लीकेज व सप्लाई आपातकाल' },
  { title: 'विद्युत डिस्कॉम फॉल्ट केंद्र', phone: '1912', desc: 'स्ट्रीट लाइट व ट्रांसफार्मर शिकायत' },
  { title: 'नगर पालिका स्वच्छता हेल्पलाइन', phone: '02925-222014', desc: 'कचरा गाड़ी व नाली जाम' },
];

