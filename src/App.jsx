import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import ExamCountdown from './components/ExamCountdown';
import RouteSeo from './components/RouteSeo';
import { SearchProvider } from './context/SearchContext';
import Home from './pages/Home';
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

// Code-split: the landing page loads eagerly; tool/content pages load on demand.
const Calendar = lazy(() => import('./pages/Calendar'));
const GradePredictor = lazy(() => import('./pages/GradePredictor'));
const CGPACalculator = lazy(() => import('./pages/CGPACalculator'));
const ImportantDocuments = lazy(() => import('./pages/ImportantDocuments'));
const About = lazy(() => import('./pages/About'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const StudyRoom = lazy(() => import('./pages/StudyRoom'));
const Nptel = lazy(() => import('./pages/Nptel'));
const Learn = lazy(() => import('./pages/Learn'));
const NotFound = lazy(() => import('./pages/NotFound'));

const RouteFallback = () => (
  <div className="min-h-[60vh] grid place-items-center" aria-busy="true" aria-label="Loading">
    <div className="w-8 h-8 rounded-full border-2 border-border border-t-primary animate-spin" />
  </div>
);

function App() {
  return (
    <Router>
      <SearchProvider>
        <RouteSeo />
        <div className="flex flex-col min-h-screen relative bg-background text-foreground transition-colors duration-300">
          {/* Graph-paper texture — static, subject-appropriate, no blobs */}
          <div className="app-grid fixed inset-0 pointer-events-none z-0" aria-hidden="true" />

          <div className="relative z-10 flex flex-col min-h-screen w-full">
            <Navbar />
            <main className="flex-grow w-full relative">
              <Suspense fallback={<RouteFallback />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/calendar" element={<Calendar />} />
                  <Route path="/grade-predictor" element={<GradePredictor />} />
                  <Route path="/cgpa-calculator" element={<CGPACalculator />} />
                  <Route path="/documents" element={<ImportantDocuments />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                  <Route path="/study-room" element={<StudyRoom />} />
                  <Route path="/nptel" element={<Nptel />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>

          <ExamCountdown />
          <CommandPalette />
        </div>
      </SearchProvider>
      <Analytics />
      <SpeedInsights />
    </Router>
  );
}

export default App;
