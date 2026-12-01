import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'IITM BS Hub';
const BASE = 'https://iitm-bs-hub.vercel.app';

/* Per-route title + description + canonical. Keyed by pathname. */
const META = {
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

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = META[pathname] || { title: SITE, description: META['/'].description };
    const url = `${BASE}${pathname === '/' ? '/' : pathname}`;

    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [pathname]);

  return null;
};

export default RouteSeo;
