import { EducationItem, ExperienceItem, Skill, AchievementItem } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

export const EDUCATION_DATA: EducationItem[] = [
  { level: 'CAP III', institution: 'The Institute of Chartered Accountants of Nepal (ICAN)', year: 'Currently Pursuing' },
  { level: 'CAP II', institution: 'The Institute of Chartered Accountants of Nepal (ICAN)', year: 'Completed August 2021' },
  { level: 'CAP I', institution: 'The Institute of Chartered Accountants of Nepal (ICAN)', year: 'Completed June 2019' },
  { level: 'BBS', institution: 'Shankar Dev Campus', year: 'Currently Pursuing' },
  { level: '+2', institution: 'Himalaya English Boarding School', year: '2018' },
  { level: 'SLC', institution: 'Shree Sunkeshari Secondary School', year: '2016' },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    company: 'G.S.N. Associates',
    role: 'Assurance Associate',
    duration: 'June 2021 – Present',
    description: 'Engaged in comprehensive accounting, auditing, and taxation services for a diverse client portfolio.',
    points: [
      'Performed bank reconciliations and prepared financial statements.',
      'Managed VAT/TDS filing, payroll, and compliance reporting.',
      'Participated in statutory and internal audits across various industries.',
      'Utilized accounting software like Tally, Zoho, and Rigo extensively.',
    ],
  },
  {
    company: 'Shree Ganesh Silai Garment',
    role: 'Accounting Associate',
    duration: 'Apr 2020 – May 2021',
    description: 'Gained foundational experience in the manufacturing sector, focusing on practical costing and accounting processes.',
    points: [
      'Handled day-to-day accounting entries and ledger management.',
      'Assisted in inventory valuation and cost of goods sold calculation.',
      'Learned the intricacies of financial operations within a manufacturing environment.',
    ],
  },
];

export const TEAM_MEMORY_IMAGES = [
    'https://i.postimg.cc/KYNk2DLt/1.jpg',
    'https://i.postimg.cc/0yv71QFs/3.jpg',
    'https://i.postimg.cc/15hqDX9W/4.jpg',
    'https://i.postimg.cc/RhrN1pzZ/5.jpg',
    'https://i.postimg.cc/9FYrTBgM/6.jpg',
    'https://i.postimg.cc/QCsjx23x/2.jpg',
];

// FIX: Added SKILLS_DATA export to resolve import error.
export const SKILLS_DATA: { [key: string]: Skill[] } = {
  'Accounting Software': [
    { name: 'Tally', percentage: 90 },
    { name: 'Zoho Books', percentage: 85 },
    { name: 'Rigo HR', percentage: 80 },
    { name: 'Microsoft Excel', percentage: 95 },
  ],
  'Technical Skills': [
    { name: 'Auditing', percentage: 88 },
    { name: 'Taxation (VAT/TDS)', percentage: 92 },
    { name: 'Financial Reporting', percentage: 85 },
    { name: 'Bank Reconciliation', percentage: 95 },
  ],
  'Soft Skills': [
    { name: 'Team Collaboration', percentage: 90 },
    { name: 'Problem Solving', percentage: 85 },
    { name: 'Attention to Detail', percentage: 95 },
    { name: 'Communication', percentage: 80 },
  ],
};

// FIX: Added ACHIEVEMENTS_DATA export to resolve import error.
export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  { title: 'Impeccable Attendance Award', issuer: 'G.S.N. Associates', year: '2023' },
  { title: 'Best Content Award in Internal Presentation', issuer: 'G.S.N. Associates', year: '2022' },
  { title: 'HISSAN Student Awards: 2017', issuer: 'HISSAN', year: '2017' },
  { title: 'HISSAN Student Awards: 2018', issuer: 'HISSAN', year: '2018' },
  { title: 'College Award', issuer: 'Himalaya English Boarding School', year: '2018' },
  { title: 'Best Student award at school', issuer: 'Shree Sunkeshari Secondary School', year: '2016' },
];

// FIX: Added PORTFOLIO_ITEMS export to resolve import error.
export const PORTFOLIO_ITEMS = [
  {
    title: 'Statutory Audits',
    description: 'Conducted statutory audits for diverse clients, ensuring compliance with Nepalese Financial Reporting Standards (NFRS) and company laws.',
  },
  {
    title: 'Internal Audits',
    description: 'Participated in internal audits to identify control weaknesses, improve processes, and mitigate risks for manufacturing and service-based companies.',
  },
  {
    title: 'Financial Reporting',
    description: 'Prepared and finalized financial statements, including balance sheets, income statements, and cash flow statements for various clients.',
  },
  {
    title: 'Taxation & Compliance',
    description: 'Managed timely filing of VAT returns, TDS statements, and other tax-related compliance, ensuring adherence to national tax regulations.',
  },
  {
    title: 'Bank Reconciliation',
    description: 'Performed monthly bank reconciliations for multiple clients to ensure the accuracy of financial records and identify discrepancies.',
  },
  {
    title: 'Payroll Management',
    description: 'Handled payroll processing and compliance for small to medium-sized enterprises, ensuring accurate and timely employee compensation.',
  },
];

// FIX: Added GALLERY_IMAGES export to resolve import error.
export const GALLERY_IMAGES: string[] = [
  'https://i.postimg.cc/y8PKvQ0Y/Picture1.jpg',
  'https://i.postimg.cc/DfqMrWr7/Picture-2.jpg',
  'https://i.postimg.cc/43DWtZnG/Picture-3.jpg',
];