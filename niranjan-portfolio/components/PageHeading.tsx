
type PageHeadingProps = {
  title: string;
  accent: string;
  subtitle: string;
};

export default function PageHeading({
  title,
  accent,
  subtitle,
}: PageHeadingProps) {
  return (
    <header className="page-heading text-center pt-14 md:pt-16 pb-10">
      <h1 className="section-title">
        {title}{" "}
        <span className="page-heading-accent">
          {accent}
        </span>
      </h1>

      <div
        className="page-heading-underline mx-auto mt-4 h-1 w-20 rounded-full"
        aria-hidden="true"
      />

      <p className="page-heading-subtitle max-w-2xl mx-auto mt-5 leading-relaxed">
        {subtitle}
      </p>
    </header>
  );
}
