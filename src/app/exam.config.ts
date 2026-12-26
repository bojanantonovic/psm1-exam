import { ExamConfig } from './exam-config.model';

export const EXAM: ExamConfig = {
  badge: 'PSM I',
  badgeColor: '#1d5fa8',
  title: 'Professional Scrum Master I',
  questionCount: 80,
  timeLimitMinutes: 60,
  passMark: 0.85,
  formats: 'multiple choice, multiple answer and true/false questions',
  questionCounts: [20, 40, 80],
  timeLimits: [0, 15, 30, 60],
  tip: 'In the real assessment the 60 minutes are tight for 80 questions: answer quickly, bookmark what you are unsure about and use the remaining time for the bookmarks.',
  colophon: 'Independent practice app, not affiliated with or endorsed by Scrum.org. Questions written for this app; explanations draw on «The Scrum Guide» (2020) by Ken Schwaber and Jeff Sutherland, licensed CC BY-SA 4.0.',
};
