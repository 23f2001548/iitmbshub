const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;

/**
 * Main written exams across terms (dates kept in sync with Calendar.jsx).
 * Quizzes start at 14:00 IST (2:00 PM) and End Term starts at 09:00 IST (9:00 AM).
 */
export const MAIN_EXAMS = [
  // Sep 2026 Term
  {
    id: 'sep2026-quiz1',
    name: 'Quiz 1',
    shortName: 'Quiz 1',
    term: 'Sep 2026',
    dateStr: '2026-11-15',
    startTimeIST: '14:00',
    displayTimeIST: '2:00 PM IST',
  },
  {
    id: 'sep2026-quiz2',
    name: 'Quiz 2',
    shortName: 'Quiz 2',
    term: 'Sep 2026',
    dateStr: '2026-12-05',
    startTimeIST: '14:00',
    displayTimeIST: '2:00 PM IST',
  },
  {
    id: 'sep2026-endterm',
    name: 'End Term',
    shortName: 'End Term',
    term: 'Sep 2026',
    dateStr: '2027-01-10',
    startTimeIST: '09:00',
    displayTimeIST: '9:00 AM IST',
  },

  // Jan 2027 Term
  {
    id: 'jan2027-quiz1',
    name: 'Quiz 1',
    shortName: 'Quiz 1',
    term: 'Jan 2027',
    dateStr: '2027-03-14',
    startTimeIST: '14:00',
    displayTimeIST: '2:00 PM IST',
  },
  {
    id: 'jan2027-quiz2',
    name: 'Quiz 2',
    shortName: 'Quiz 2',
    term: 'Jan 2027',
    dateStr: '2027-04-11',
    startTimeIST: '14:00',
    displayTimeIST: '2:00 PM IST',
  },
  {
    id: 'jan2027-endterm',
    name: 'End Term',
    shortName: 'End Term',
    term: 'Jan 2027',
    dateStr: '2027-05-09',
    startTimeIST: '09:00',
    displayTimeIST: '9:00 AM IST',
  },

  // May 2027 Term
  {
    id: 'may2027-quiz1',
    name: 'Quiz 1',
    shortName: 'Quiz 1',
    term: 'May 2027',
    dateStr: '2027-07-11',
    startTimeIST: '14:00',
    displayTimeIST: '2:00 PM IST',
  },
  {
    id: 'may2027-quiz2',
    name: 'Quiz 2',
    shortName: 'Quiz 2',
    term: 'May 2027',
    dateStr: '2027-08-08',
    startTimeIST: '14:00',
    displayTimeIST: '2:00 PM IST',
  },
  {
    id: 'may2027-endterm',
    name: 'End Term',
    shortName: 'End Term',
    term: 'May 2027',
    dateStr: '2027-09-05',
    startTimeIST: '09:00',
    displayTimeIST: '9:00 AM IST',
  },

  // Sep 2027 Term
  {
    id: 'sep2027-quiz1',
    name: 'Quiz 1',
    shortName: 'Quiz 1',
    term: 'Sep 2027',
    dateStr: '2027-11-07',
    startTimeIST: '14:00',
    displayTimeIST: '2:00 PM IST',
  },
  {
    id: 'sep2027-quiz2',
    name: 'Quiz 2',
    shortName: 'Quiz 2',
    term: 'Sep 2027',
    dateStr: '2027-12-12',
    startTimeIST: '14:00',
    displayTimeIST: '2:00 PM IST',
  },
  {
    id: 'sep2027-endterm',
    name: 'End Term',
    shortName: 'End Term',
    term: 'Sep 2027',
    dateStr: '2028-01-09',
    startTimeIST: '09:00',
    displayTimeIST: '9:00 AM IST',
  },
];

/**
 * Parses an exam date and time string strictly in IST (UTC+05:30),
 * independent of the visitor's browser timezone.
 */
export function parseISTTimestamp(dateStr, timeStr) {
  return Date.parse(`${dateStr}T${timeStr}:00+05:30`);
}

/**
 * Formats an exam timestamp in Asia/Kolkata (IST) for display.
 */
export function formatExamDateIST(timestampMs) {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(timestampMs));
}

/**
 * Returns the next upcoming (or currently ongoing) exam and remaining time in IST.
 * Keeps an exam visible as "ongoing" until 18:00 IST on exam day before rolling over.
 */
export function getNextExamState(nowMs = Date.now()) {
  for (const exam of MAIN_EXAMS) {
    const startMs = parseISTTimestamp(exam.dateStr, exam.startTimeIST);
    const dayEndMs = parseISTTimestamp(exam.dateStr, '18:00');

    if (nowMs < startMs) {
      const diffMs = startMs - nowMs;
      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      return {
        exam,
        status: 'upcoming',
        startMs,
        formattedDate: formatExamDateIST(startMs),
        remaining: { days, hours, minutes, seconds },
      };
    }

    if (nowMs >= startMs && nowMs <= dayEndMs) {
      return {
        exam,
        status: 'ongoing',
        startMs,
        formattedDate: formatExamDateIST(startMs),
        remaining: { days: 0, hours: 0, minutes: 0, seconds: 0 },
      };
    }
  }

  return null;
}

/**
 * Formats the current wall-clock time in IST for subtle verification/display.
 */
export function getCurrentISTTimeLabel(nowMs = Date.now()) {
  const istDate = new Date(nowMs + IST_OFFSET_MS);
  const hh = String(istDate.getUTCHours()).padStart(2, '0');
  const mm = String(istDate.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm} IST`;
}
