/*
 * Shared tool-page header — left-aligned, matching the Home "index" language:
 * an icon tile, a Bricolage title with a crimson highlight word, a muted
 * description, and a hairline rule.
 */
const PageHeader = ({ icon: Icon, title, highlight, description, className = '' }) => (
  <header className={`mb-8 ${className}`}>
    <div className="flex items-start gap-4">
      {Icon && (
        <span className="shrink-0 grid place-items-center w-12 h-12 rounded-xl border border-border bg-foreground/[0.03] text-primary">
          <Icon className="w-6 h-6" strokeWidth={2} />
        </span>
      )}
      <div className="min-w-0">
        <h1 className="font-display font-extrabold tracking-tight text-foreground text-[2rem] sm:text-4xl md:text-[2.75rem] leading-[1.08]">
          {title}
          {highlight && <> <span className="text-primary">{highlight}</span></>}
        </h1>
        {description && (
          <p className="mt-2.5 text-base md:text-lg text-muted max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
    <div className="mt-6 h-px bg-border" />
  </header>
);

export default PageHeader;
