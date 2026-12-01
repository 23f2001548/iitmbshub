import { motion } from 'framer-motion';
import { Video, Users, ExternalLink } from 'lucide-react';

const StudyRoom = () => {
  // Permanent Google Meet link
  const GMEET_LINK = "https://meet.google.com/cdm-swjf-sem";

  const guidelines = [
    'Keep your microphone muted unless speaking.',
    'Cameras are optional but encouraged for accountability.',
    'Use the Meet chat for non-urgent questions.',
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 min-h-[calc(100vh-80px)] flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center mb-12 max-w-2xl mx-auto flex flex-col items-center"
      >
        <span className="grid place-items-center w-16 h-16 rounded-2xl border border-border bg-foreground/[0.03] text-primary mb-6">
          <Video className="w-8 h-8" strokeWidth={2} />
        </span>
        <h1 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-foreground mb-5">
          The IITM BS <span className="text-primary">Study Room</span>
        </h1>
        <p className="text-base md:text-lg text-muted leading-relaxed">
          Join our 24/7 Google Meet space. Study alongside other students, turn on your camera for
          accountability, or share your screen to work through coursework together.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="w-full max-w-md"
      >
        <div className="glass p-8">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2.5 mb-6 px-4 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">Room is open 24/7</span>
            </div>

            <a
              href={GMEET_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full group inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary hover:bg-primary-hover text-primary-foreground rounded-2xl font-semibold text-lg shadow-sm transition-colors"
            >
              <Video className="w-6 h-6" />
              <span>Join Google Meet</span>
              <ExternalLink className="w-5 h-5 opacity-80" />
            </a>

            <div className="mt-8 pt-8 border-t border-border w-full">
              <h2 className="font-semibold text-sm text-foreground mb-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" /> Room guidelines
              </h2>
              <ul className="space-y-3 text-sm text-muted">
                {guidelines.map((g) => (
                  <li key={g} className="flex items-start gap-2.5">
                    <span className="text-primary mt-0.5 shrink-0">•</span>
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StudyRoom;
