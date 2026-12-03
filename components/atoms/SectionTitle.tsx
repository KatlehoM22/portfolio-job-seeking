type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="section-title rise-in">
      {eyebrow ? (
        <p className="section-eyebrow tech-label text-[0.68rem] font-semibold text-primary">
          <span className="eyebrow-mark" aria-hidden="true" />
          {"//"} {eyebrow}
        </p>
      ) : null}
      <h1 className="page-title text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
