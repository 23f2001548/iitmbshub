import { Link } from 'react-router-dom';
import { Search, ArrowLeft } from 'lucide-react';
import { useSearch } from '../context/SearchContext';

const NotFound = () => {
  const { open } = useSearch();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
      <p className="font-mono text-sm tracking-widest text-muted mb-4">ERROR 404</p>
      <h1 className="font-display font-extrabold text-4xl md:text-5xl tracking-tight text-foreground leading-[1.1] mb-4">
        This page isn&apos;t in the <span className="text-primary">index</span>.
      </h1>
      <p className="text-muted max-w-md mb-9 leading-relaxed">
        The link may be broken, or the page may have moved. Search the hub or head back to the start.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => open()}
          className="inline-flex items-center gap-3 h-12 pl-5 pr-3 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-semibold transition-colors"
        >
          <Search className="w-4 h-4" />
          Search the hub
          <span className="kbd !text-primary-foreground/80 !border-white/20 !bg-white/10">⌘K</span>
        </button>
        <Link
          to="/"
          className="inline-flex items-center gap-2 h-12 px-5 rounded-xl border border-border bg-surface/60 text-foreground font-semibold hover:border-primary/40 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
