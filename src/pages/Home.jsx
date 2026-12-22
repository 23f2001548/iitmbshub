import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, ExternalLink, ArrowUpRight, CornerDownRight } from 'lucide-react';
import { useSearch } from '../context/SearchContext';
import { sections, allLinks, linkCount, toolCount } from '../data/links';

/* ── A single directory entry ── */
const HubCard = ({ item }) => {
  const Icon = item.icon;
  const internal = !!item.path;

  const body = (
    <div className="hub-card group h-full p-4 sm:p-5 flex items-start gap-4">
      <span className="shrink-0 grid place-items-center w-11 h-11 rounded-xl border border-border bg-foreground/[0.03] text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
        <Icon className="w-[22px] h-[22px]" strokeWidth={2} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <h3 className="font-display font-bold text-[1.05rem] leading-snug text-foreground truncate">
            {item.name}
          </h3>
          {internal ? (
            <CornerDownRight className="w-3.5 h-3.5 text-muted shrink-0" />
          ) : (
            <ExternalLink className="w-3.5 h-3.5 text-muted shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          )}
        </div>
        <p className="mt-1 text-[0.82rem] leading-relaxed text-muted line-clamp-2">
          {item.description}
        </p>
      </div>
    </div>
  );

  return internal ? (
    <Link to={item.path} className="block h-full rounded-[14px]">{body}</Link>
  ) : (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="block h-full rounded-[14px]">{body}</a>
  );
};

/* ── Sticky section index (desktop) ── */
const IndexRail = ({ activeId, onJump }) => (
  <nav className="hidden lg:block sticky top-28 self-start" aria-label="Sections">
    <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4 pl-3">Index</p>
    <ul className="space-y-0.5">
      {sections.map((s) => {
        const active = s.id === activeId;
        return (
          <li key={s.id}>
            <button
              onClick={() => onJump(s.id)}
              className={`group w-full flex items-center justify-between gap-3 pl-3 pr-2 py-2 rounded-lg text-left transition-colors ${
                active ? 'bg-primary/10 text-foreground' : 'text-muted hover:text-foreground hover:bg-foreground/[0.03]'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className={`h-4 w-[3px] rounded-full transition-colors ${active ? 'bg-primary' : 'bg-transparent group-hover:bg-border'}`} />
                <span className="text-sm font-medium truncate">{s.title}</span>
              </span>
              <span className="font-mono text-[11px] text-muted/80 shrink-0">{s.items.length}</span>
            </button>
          </li>
        );
      })}
    </ul>
  </nav>
);

const Home = () => {
  const { open } = useSearch();
  const [activeId, setActiveId] = useState(sections[0].id);
  const sectionRefs = useRef({});

  const jump = (id) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Scroll-spy for the index rail.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const quickStart = [
    allLinks.find((l) => l.name === 'NPTEL Courses'),
    allLinks.find((l) => l.name === 'IITM Dashboard'),
    allLinks.find((l) => l.name === 'IITM Discourse'),
    allLinks.find((l) => l.name === 'Grade Predictor'),
    allLinks.find((l) => l.name === 'Score Checker'),
  ].filter(Boolean);

  return (
    <div className="relative">
      {/* ───────── Hero ───────── */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-10 md:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          {/* Left: identity + search */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 text-[0.78rem] font-medium text-muted mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Unofficial · student-run · always current
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display font-extrabold tracking-tight text-foreground text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.1rem]"
            >
              Your IITM&nbsp;BS degree,
              <br className="hidden sm:block" /> fully <span className="text-primary">indexed.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-5 text-base sm:text-lg text-muted max-w-[46ch] leading-relaxed"
            >
              Every portal, tool, and resource — scattered across a dozen emails and forums —
              gathered into one place you can actually search.
            </motion.p>

            {/* Search centerpiece */}
            <motion.button
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.18 }}
              onClick={() => open()}
              className="mt-8 w-full max-w-xl flex items-center gap-3.5 px-5 h-14 sm:h-16 rounded-2xl bg-surface border border-border text-left hover:border-primary/50 focus-visible:border-primary transition-colors shadow-sm"
            >
              <Search className="w-5 h-5 text-primary shrink-0" strokeWidth={2.4} />
              <span className="flex-1 text-muted text-[15px] sm:text-base">
                Search {linkCount} links &amp; tools…
              </span>
              <span className="kbd hidden sm:inline-flex">⌘K</span>
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-3 font-mono text-[12px] text-muted/80"
            >
              {linkCount} links · {toolCount} built-in tools · {sections.length} sections
            </motion.p>
          </div>

          {/* Right: real quick-start, not decorative skeletons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="glass p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">Start here</p>
              <ul className="space-y-1">
                {quickStart.map((item) => {
                  const Icon = item.icon;
                  const internal = !!item.path;
                  const inner = (
                    <span className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl hover:bg-foreground/[0.03] transition-colors">
                      <span className="shrink-0 grid place-items-center w-9 h-9 rounded-lg border border-border bg-foreground/[0.03] text-primary">
                        <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-sm text-foreground truncate">{item.name}</span>
                        <span className="block text-[11px] text-muted truncate">{item.sectionTitle}</span>
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-muted shrink-0" />
                    </span>
                  );
                  return (
                    <li key={item.id}>
                      {internal
                        ? <Link to={item.path} className="block">{inner}</Link>
                        : <a href={item.url} target="_blank" rel="noopener noreferrer" className="block">{inner}</a>}
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Category chips */}
        <div className="mt-10 -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => jump(s.id)}
              className="shrink-0 px-4 py-2 rounded-full border border-border bg-surface/70 text-sm font-medium text-foreground/80 hover:border-primary/50 hover:text-primary transition-colors"
            >
              {s.title}
            </button>
          ))}
        </div>
      </section>

      {/* ───────── Directory ───────── */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid lg:grid-cols-[180px_1fr] xl:grid-cols-[200px_1fr] gap-8 xl:gap-12">
          <IndexRail activeId={activeId} onJump={jump} />

          <div className="space-y-16">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                ref={(el) => (sectionRefs.current[section.id] = el)}
                className="scroll-mt-24"
              >
                <header className="mb-6">
                  <div className="flex items-baseline gap-3">
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-foreground">
                      {section.title}
                    </h2>
                    <span className="font-mono text-sm text-muted">{section.items.length}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted">{section.blurb}</p>
                  <div className="mt-4 h-px bg-border" />
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-3.5">
                  {section.items.map((item) => (
                    <HubCard key={item.name} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
