type TProps = {
  /** Section number shown above the heading, e.g. 1 → "01". */
  index: number;
  heading: string;
  content?: string | undefined;
};

export const SectionHeading = ({ index, heading, content }: TProps) => (
  <div className="mb-14 text-center">
    <div className="text-brand mb-3 font-mono text-xs font-semibold tracking-[0.25em]">
      {String(index).padStart(2, '0')}
    </div>
    <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
      {heading}
    </h2>
    {content && (
      <p className="text-muted-foreground mx-auto mt-4 max-w-2xl text-sm leading-7 sm:text-base">
        {content}
      </p>
    )}
  </div>
);
