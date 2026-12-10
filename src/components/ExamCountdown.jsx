import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CalendarDays, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { getNextExamState } from '../data/exams';

const STORAGE_KEY = 'iitmbs-exam-timer-minimized';

function getInitialMinimized() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) return saved === 'true';
    return true;
  } catch {
    return true;
  }
}

const pad2 = (n) => String(n).padStart(2, '0');

const TimeUnit = ({ value, label, highlight = false }) => (
  <div className="rounded-xl border border-border bg-background/75 px-1.5 py-2 text-center">
    <div
      className={`font-mono text-lg font-bold leading-none tabular-nums ${
        highlight ? 'text-primary' : 'text-foreground'
      }`}
    >
      {pad2(value)}
    </div>
    <div className="mt-1 font-mono text-[9px] font-semibold uppercase tracking-wider text-muted">
      {label}
    </div>
  </div>
);

const ExamCountdown = () => {
  const { pathname } = useLocation();
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [isMinimized, setIsMinimized] = useState(getInitialMinimized);

  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleMinimized = (nextValue) => {
    setIsMinimized(nextValue);
    try {
      localStorage.setItem(STORAGE_KEY, String(nextValue));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  const examState = getNextExamState(nowMs);
  if (!examState) return null;

  const { exam, status, formattedDate, remaining } = examState;
  const isOngoing = status === 'ongoing';

  return (
    <aside
      aria-label="Next exam countdown"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 pointer-events-auto"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isMinimized ? (
          <motion.button
            key="pill"
            type="button"
            onClick={() => toggleMinimized(false)}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            className="glass px-3.5 py-2.5 flex items-center gap-2.5 hover:border-primary/50 transition-colors group"
            aria-label={`Expand ${exam.name} countdown`}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>

            <span className="font-display text-sm font-bold text-foreground tracking-tight">
              {exam.shortName}
            </span>

            <span className="text-muted/60 text-xs">·</span>

            <span className="font-mono text-xs font-semibold text-primary tabular-nums">
              {isOngoing
                ? 'Exam Day'
                : `${remaining.days}d ${pad2(remaining.hours)}h ${pad2(remaining.minutes)}m ${pad2(remaining.seconds)}s`}
            </span>

            <ChevronUp className="w-3.5 h-3.5 text-muted group-hover:text-foreground transition-colors ml-0.5" />
          </motion.button>
        ) : (
          <motion.div
            key="card"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            className="glass w-[calc(100vw-2rem)] max-w-[300px] p-4"
          >
            {/* Top status bar */}
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
                  {isOngoing ? 'Exam Day · IST' : 'Next Exam · IST'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => toggleMinimized(true)}
                aria-label="Minimize exam countdown"
                className="w-7 h-7 grid place-items-center rounded-lg text-muted hover:text-foreground hover:bg-foreground/5 transition-colors"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>

            {/* Exam title & date */}
            <div className="mb-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold tracking-tight text-foreground leading-tight">
                  {exam.name}
                </h2>
                <span className="font-mono text-[10px] font-semibold text-muted bg-foreground/[0.04] border border-border px-2 py-0.5 rounded-md shrink-0">
                  {exam.term}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted">
                <Clock className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                <span>
                  {formattedDate} · {exam.displayTimeIST}
                </span>
              </p>
            </div>

            {/* Countdown or Exam Day status */}
            {isOngoing ? (
              <div className="rounded-xl border border-primary/25 bg-primary/10 px-3 py-2.5 text-center mb-3">
                <p className="font-display text-sm font-bold text-primary">
                  Exam in progress today
                </p>
                <p className="font-mono text-[11px] text-foreground/75 mt-0.5">
                  Started at {exam.displayTimeIST}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2 mb-3">
                <TimeUnit value={remaining.days} label="Days" highlight />
                <TimeUnit value={remaining.hours} label="Hrs" />
                <TimeUnit value={remaining.minutes} label="Min" />
                <TimeUnit value={remaining.seconds} label="Sec" />
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between pt-2.5 border-t border-border text-[11px]">
              <span className="font-mono text-muted">UTC+05:30</span>
              {pathname !== '/calendar' ? (
                <Link
                  to="/calendar"
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
                >
                  <CalendarDays className="w-3 h-3" />
                  Full schedule
                  <ArrowRight className="w-3 h-3" />
                </Link>
              ) : (
                <span className="font-medium text-muted">On schedule page</span>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
};

export default ExamCountdown;
