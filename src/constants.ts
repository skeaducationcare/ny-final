import { NavItem, JourneyStep, NewsItem } from './types';

export const MAIN_MENU: NavItem[] = [
  {
    title: 'Du vil ansøge',
    path: '/apply',
    children: [
      { title: 'Work', path: '/apply/work' },
      { title: 'Study', path: '/apply/study' },
      { title: 'Family', path: '/apply/family' },
      { title: 'Visa', path: '/apply/visa' },
    ],
  },
  {
    title: 'Du venter svar',
    path: '/waiting',
    children: [
      { title: 'Processing times', path: '/waiting/processing-times' },
      { title: 'Check status', path: '/waiting/status' },
      { title: 'Next steps', path: '/waiting/next-steps' },
    ],
  },
  {
    title: 'Du har fået svar',
    path: '/received',
    children: [
      { title: 'Approved permits', path: '/received/approved' },
      { title: 'Rejections & Appeals', path: '/received/appeals' },
    ],
  },
  {
    title: 'Du vil forlænge',
    path: '/extend',
    children: [
      { title: 'Extension rules', path: '/extend/rules' },
      { title: 'Permanent residence', path: '/extend/permanent' },
    ],
  },
  {
    title: 'Din situation ændrer sig',
    path: '/changing',
    children: [
      { title: 'Changing jobs', path: '/changing/jobs' },
      { title: 'Personal status changes', path: '/changing/status' },
    ],
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'apply',
    title: 'Du vil ansøge',
    description: 'Du vil ansøge om at besøge, bo eller arbejde i Danmark eller Grønland.',
    icon: 'FileText',
    path: '/apply',
  },
  {
    id: 'waiting',
    title: 'Du venter svar',
    description: 'Du har ansøgt og venter svar på din ansøgning.',
    icon: 'Clock',
    path: '/waiting',
  },
  {
    id: 'received',
    title: 'Du har fået svar',
    description: 'Du har fået svar på din ansøgning.',
    icon: 'CheckCircle',
    path: '/received',
  },
  {
    id: 'extend',
    title: 'Du vil forlænge',
    description: 'Du har tilladelse til at være i Danmark og ønsker at forlænge din opholdstilladelse.',
    icon: 'RefreshCw',
    path: '/extend',
  },
  {
    id: 'changing',
    title: 'Din situation ændrer sig',
    description: 'Hvad du skal gøre, hvis du skifter job eller din personlige situation ændrer sig.',
    icon: 'Shuffle',
    path: '/changing',
  },
];

export const RECENT_NEWS: NewsItem[] = [
  {
    id: '1',
    date: 'Oct 24, 2025',
    title: 'New rules for work permits for researchers',
    category: 'Legislation',
  },
  {
    id: '2',
    date: 'Oct 20, 2025',
    title: 'Processing times for family reunification adjusted',
    category: 'Service',
  },
  {
    id: '3',
    date: 'Oct 15, 2025',
    title: 'Digital portal maintenance on Sunday morning',
    category: 'News',
  },
];
