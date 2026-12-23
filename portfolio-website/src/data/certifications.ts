interface CertificationPreview {
  src: string;
  width: number;
  height: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  institution?: string;
  completion: string;
  dateLabel?: 'Completion date' | 'Issue date';
  duration?: string;
  score?: string;
  achievement?: string;
  preview: CertificationPreview;
  additionalPreviews?: CertificationPreview[];
  pdf: string;
  verificationUrl?: string;
}

const nptelAsset = 'certificates/nptel-introduction-to-semiconductor-devices';
const ciscoAsset = 'certificates/cisco-it-essentials';
const ciscoCredentialAsset = `${ciscoAsset}-credential`;
const ciscoCredentialPreview = { src: `${ciscoCredentialAsset}.webp`, width: 1584, height: 1224 };
const ciscoVerificationUrl = 'https://www.credly.com/badges/4bd32da7-1057-439a-9790-11b0962b33e3';
const mentibyAsset = 'certificates/mentiby-placement-plan-workshop';
const officeMasterAsset = 'certificates/officemaster-power-bi-workshop';

export const certifications: Certification[] = [
  {
    id: 'nptel-semiconductor-devices',
    title: 'Introduction to Semiconductor Devices',
    issuer: 'NPTEL',
    institution: 'Indian Institute of Technology Hyderabad',
    completion: 'July–October 2026',
    duration: '12 weeks',
    score: '68%',
    achievement: 'Elite',
    preview: { src: `${nptelAsset}.webp`, width: 1683, height: 1190 },
    pdf: `${nptelAsset}.pdf`,
    verificationUrl: 'https://nptel.ac.in/verify/NOC-P3Y9-Z0CQ-HZ67D',
  },
  {
    id: 'cisco-it-essentials',
    title: 'IT Essentials',
    issuer: 'Cisco Networking Academy',
    institution: "Vignan's Lara Institute of Science & Technology",
    completion: '15 January 2026',
    dateLabel: 'Completion date',
    achievement: 'Student-level credential',
    preview: { src: `${ciscoAsset}.webp`, width: 1800, height: 1220 },
    additionalPreviews: [ciscoCredentialPreview],
    pdf: `${ciscoAsset}.pdf`,
    verificationUrl: ciscoVerificationUrl,
  },
  {
    id: 'cisco-it-essentials-credential',
    title: 'IT Essentials – Certificate of Course Completion',
    issuer: 'Cisco Networking Academy',
    completion: '15 January 2026',
    dateLabel: 'Issue date',
    achievement: 'Student-level credential',
    preview: ciscoCredentialPreview,
    pdf: `${ciscoCredentialAsset}.pdf`,
    verificationUrl: ciscoVerificationUrl,
  },
  {
    id: 'mentiby-placement-plan-workshop',
    title: 'MentiBY Placement Plan Workshop',
    issuer: 'MentiBY',
    completion: '17 October 2026',
    dateLabel: 'Issue date',
    achievement: 'Certificate of Participation',
    preview: { src: `${mentibyAsset}.webp`, width: 1684, height: 1191 },
    pdf: `${mentibyAsset}.pdf`,
  },
  {
    id: 'officemaster-power-bi-workshop',
    title: 'Power BI Workshop',
    issuer: 'OfficeMaster',
    completion: '6 April 2026',
    dateLabel: 'Issue date',
    achievement: 'Certificate of Completion',
    preview: { src: `${officeMasterAsset}.webp`, width: 1800, height: 1200 },
    pdf: `${officeMasterAsset}.pdf`,
    verificationUrl: 'https://certx.in/certificate/36a28147-6eed-47a5-8342-e5f926ebba611209874',
  },
];
