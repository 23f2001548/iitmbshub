import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CornerDownLeft, ArrowUpDown, ExternalLink, SearchX, X } from 'lucide-react';
import { useSearch } from '../context/SearchContext';
import { allLinks, linkCount } from '../data/links';

/* Lightweight ranking: exact/prefix/substring on name, then description, then section. */
function rank(links, raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return links;
  const scored = [];
  for (const link of links) {
    const name = link.name.toLowerCase();
    const desc = link.description.toLowerCase();
    const sec = link.sectionTitle.toLowerCase();
    let score = -1;
    if (name === q) score = 120;
    else if (name.startsWith(q)) score = 100;
    else if (name.includes(q)) score = 70;
    else if (q.length >= 3 && subsequence(q, name)) score = 45;
    else if (desc.includes(q)) score = 30;
    else if (sec.includes(q)) score = 15;
    if (score >= 0) scored.push({ link, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.link);
}

// fuzzy: are all chars of q present in order inside text?
function subsequence(q, text) {
  let i = 0;
  for (let j = 0; j < text.length && i < q.length; j++) {
    if (text[j] === q[i]) i++;
  }
  return i === q.length;
}

const CommandPalette = () => {
  const { isOpen, close, initialQuery } = useSearch();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const results = useMemo(() => rank(allLinks, query), [query]);

  // Seed query + focus input when opened.
  useEffect(() => {
    if (isOpen) {
      setQuery(initialQuery || '');
      setActive(0);
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [isOpen, initialQuery]);

  useEffect(() => { setActive(0); }, [query]);

  const go = (link) => {
    if (!link) return;
    close();
    if (link.path) navigate(link.path);
    else window.open(link.url, '_blank', 'noopener,noreferrer');
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); go(results[active]); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
  };

  // Keep the active row in view.
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh] sm:pt-[14vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {/* scrim */}
          <div
            className="absolute inset-0 bg-[#231c1a]/45 dark:bg-black/65 backdrop-blur-[2px]"
            onClick={close}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search the hub"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            className="relative w-full max-w-xl bg-surface border border-border rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* input row */}
            <div className="flex items-center gap-3 px-4 border-b border-border">
              <Search className="w-5 h-5 text-primary shrink-0" strokeWidth={2.4} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={`Search ${linkCount} links & tools…`}
                className="flex-1 bg-transparent py-4 text-foreground text-[15px] font-medium placeholder:text-muted/70 outline-none"
                autoComplete="off" autoCorrect="off" spellCheck="false"
              />
              <button
                onClick={close}
                className="shrink-0 p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-foreground/5 transition-colors"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* results */}
            <div ref={listRef} className="max-h-[52vh] overflow-y-auto py-2">
              {results.length === 0 ? (
                <div className="px-5 py-12 flex flex-col items-center text-center text-muted">
                  <SearchX className="w-7 h-7 mb-3 opacity-60" />
                  <p className="text-sm font-medium text-foreground">No matches for “{query}”</p>
                  <p className="text-xs mt-1">Try a portal, a tool, or a course name.</p>
                </div>
              ) : (
                results.map((link, i) => {
                  const Icon = link.icon;
                  const isActive = i === active;
                  return (
                    <button
                      key={link.id}
                      data-idx={i}
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(link)}
                      className={`w-full flex items-center gap-3.5 px-3 mx-2 py-2.5 rounded-xl text-left transition-colors ${
                        isActive ? 'bg-primary/10' : 'hover:bg-foreground/[0.03]'
                      }`}
                      style={{ width: 'calc(100% - 1rem)' }}
                    >
                      <span className={`shrink-0 grid place-items-center w-9 h-9 rounded-lg border ${
                        isActive ? 'border-primary/40 bg-primary/10 text-primary' : 'border-border bg-foreground/[0.03] text-muted'
                      }`}>
                        <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="font-semibold text-[14px] text-foreground truncate">{link.name}</span>
                          {link.isExternal && <ExternalLink className="w-3 h-3 text-muted shrink-0" />}
                        </span>
                        <span className="block text-xs text-muted truncate">{link.description}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-muted/80 px-2 py-1 rounded-md bg-foreground/[0.04] hidden sm:block">
                        {link.sectionTitle.split(' ')[0]}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* footer */}
            <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-t border-border text-[11px] text-muted">
              <span className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1"><ArrowUpDown className="w-3 h-3" /> navigate</span>
                <span className="mx-1 opacity-40">·</span>
                <span className="inline-flex items-center gap-1"><CornerDownLeft className="w-3 h-3" /> open</span>
              </span>
              <span className="font-mono">{results.length}/{linkCount}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
