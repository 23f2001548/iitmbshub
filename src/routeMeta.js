// Single source of route metadata — used at runtime by RouteSeo and at
// build time by scripts/prerender-meta.mjs to write static per-route <head>s.
export const SITE = 'IITM BS Hub';
export const BASE = 'https://iitm-bs-hub.vercel.app';

export const routeMeta = {
  '/': {
    title: 'IITM BS Hub — Every portal, tool & resource for the IITM BS degree',
    description: 'A free, student-built index for the IIT Madras BS degree: search 50+ portals, notes, PYQs and career links, plus a CGPA calculator, grade predictor, calendar and study room.',
  },
  '/calendar': {
    title: 'Academic Calendar — IITM BS Hub',
    description: 'The current-term academic calendar for the IIT Madras BS degree, with key dates for quizzes, exams and deadlines.',
  },
  '/grade-predictor': {
    title: 'Grade Predictor — IITM BS Hub',
    description: 'Estimate your final grade and find the exact end-term marks needed for each target grade in any IITM BS course.',
  },
  '/cgpa-calculator': {
    title: 'CGPA Calculator — IITM BS Hub',
    description: 'Calculate your IIT Madras BS CGPA level-by-level — enter grades course-by-course or type CGPA directly, matching the official grade-card structure.',
  },
  '/documents': {
    title: 'Important Documents — IITM BS Hub',
    description: 'Quick access to IITM BS student handbooks, grading schemes, academic calendars and official policy documents.',
  },
  '/study-room': {
    title: 'Virtual Study Room — IITM BS Hub',
    description: 'Join a virtual co-working study room and focus alongside other IIT Madras BS students over video.',
  },
  '/nptel': {
    title: 'NPTEL Courses Jan–Apr 2027 — IITM BS Hub',
    description: 'How IITM BS students earn credits through SWAYAM NPTEL courses: course lists, joining form details, exam and credit transfer fees for Jan–Apr 2027.',
  },
  '/learn': {
    title: 'Learn — IITM BS Hub',
    description: 'Self-paced tracks: beginner courses on FastAPI, NLP, MCP, PyTorch, LangGraph, Deep Learning and Machine Learning, and notes for Software Engineering, Software Testing, Deep Learning and SPG, in English and Hinglish.',
  },
  '/about': {
    title: 'About — IITM BS Hub',
    description: 'What IITM BS Hub is, who builds it, and how you can contribute resources for the IIT Madras BS community.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy — IITM BS Hub',
    description: 'How IITM BS Hub handles your data and privacy.',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions — IITM BS Hub',
    description: 'The terms of use for IITM BS Hub.',
  },
};
