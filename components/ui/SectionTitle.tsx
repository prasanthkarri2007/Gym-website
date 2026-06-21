interface SectionTitleProps {
  label: string;
  title: string;
  description?: string;
}

export default function SectionTitle({
  label,
  title,
  description,
}: SectionTitleProps) {
  return (
    <div className="mb-16">
      <p
        className="
        mb-6
        text-sm
        uppercase
        tracking-[0.35em]
        text-lime-400
      "
      >
        / {label}
      </p>

      <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
        <h2
          className="
          heading-font
          uppercase
          leading-[0.9]
          tracking-tight
          text-white
          text-5xl
          md:text-7xl
        "
        >
          {title}
        </h2>

        {description && (
          <p className="max-w-md text-zinc-400">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}