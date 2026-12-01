import { Link } from 'react-router-dom';
import { linkCount, toolCount } from '../data/links';
import Logo from './Logo';

const LinkedInIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-border bg-surface/40 relative z-10">
      <div className="max-w-[1400px] mx-auto py-14 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <Logo size={32} />
              <span className="font-display font-extrabold text-xl tracking-tight text-foreground">
                IITM&nbsp;BS <span className="text-primary">Hub</span>
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-5">
              A student-built index of {linkCount} links and {toolCount} tools for the IIT Madras BS degree.
              Unofficial, and not affiliated with IIT Madras.
            </p>
            <a
              href="https://www.linkedin.com/in/gauravjhaiitm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground bg-surface hover:border-primary/40 hover:text-primary px-4 py-2 rounded-xl border border-border transition-colors"
            >
              <LinkedInIcon className="w-4 h-4 text-[#0A66C2] dark:text-[#70B5F9]" />
              Found a bug or have a suggestion?
            </a>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <div className="flex gap-5 text-sm font-medium text-muted">
              <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link to="/terms-and-conditions" className="hover:text-primary transition-colors">Terms &amp; Conditions</Link>
            </div>
            <p className="font-mono text-xs text-muted/70">
              © {new Date().getFullYear()} IITM BS Hub · Built for students
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
