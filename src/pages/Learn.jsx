import { ArrowRight, ArrowUpRight, GraduationCap } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { tracks } from '../data/tracks';

const lessonsDone = ({ key, total }) => {
  try {
    const done = JSON.parse(localStorage.getItem(key))?.done ?? {};
    return Math.min(Object.keys(done).length, total);
  } catch {
    return 0;
  }
};

const TrackCard = ({ track }) => {
  const external = track.url.startsWith('http');
  const done = track.progress ? lessonsDone(track.progress) : 0;
  const Arrow = external ? ArrowUpRight : ArrowRight;
  const action = external ? 'Open' : done ? 'Continue' : 'Start';

  return (
    <a
      href={track.url}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="flex flex-col rounded-2xl border border-border bg-surface/60 p-5 sm:p-6 hover:border-primary/40 transition-colors"
    >
      <h2 className="font-display font-bold text-xl text-foreground">{track.name}</h2>
      <p className="mt-1 text-xs text-muted">{track.meta}</p>
      <p className="mt-3 text-sm text-muted leading-relaxed">{track.description}</p>

      <div className="mt-auto pt-5">
        {done > 0 && (
          <div className="mb-4">
            <p className="text-xs text-muted mb-1.5">
              {done} of {track.progress.total} lessons done
            </p>
            <div className="h-1.5 rounded-full bg-foreground/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(done / track.progress.total) * 100}%` }}
              />
            </div>
          </div>
        )}
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
          {action} <Arrow className="w-4 h-4" />
        </span>
      </div>
    </a>
  );
};

const Learn = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 md:py-14">
    <PageHeader
      icon={GraduationCap}
      title="Learn"
      description="Pick a track and continue where you left off. Your progress is saved in this browser."
    />
    <div className="grid sm:grid-cols-2 gap-4">
      {tracks.map((track) => (
        <TrackCard key={track.url} track={track} />
      ))}
    </div>
  </div>
);

export default Learn;
