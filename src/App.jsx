import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import RouteSeo from './components/RouteSeo';
import { SearchProvider } from './context/SearchContext';
import Home from './pages/Home';
import Calendar from './pages/Calendar';
import GradePredictor from './pages/GradePredictor';
import CGPACalculator from './pages/CGPACalculator';
import ImportantDocuments from './pages/ImportantDocuments';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';
import StudyRoom from './pages/StudyRoom';
import { Analytics } from "@vercel/analytics/react";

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
              </Routes>
            </main>
            <Footer />
          </div>

          <CommandPalette />
        </div>
      </SearchProvider>
      <Analytics />
    </Router>
  );
}

export default App;
