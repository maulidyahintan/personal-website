type SectionHeadingProps = Readonly<{ id?: string; children: React.ReactNode }>;

/** Section title that sticks to the top on small screens so readers always know where they are. */
export function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <div className="sticky top-0 z-20 -mx-5 mb-8 bg-background/85 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-12 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <h2 id={id} className="display-title text-2xl sm:text-4xl md:text-5xl">
        {children}
      </h2>
    </div>
  );
}
