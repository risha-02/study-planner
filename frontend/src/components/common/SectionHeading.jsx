function SectionHeading({ title, subtitle }) {
  return (
    <div className="space-y-2">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-ink-900">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-[32rem] text-base leading-7 text-ink-500">{subtitle}</p>
      )}
    </div>
  );
}

export default SectionHeading;
