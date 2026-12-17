function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-teal-300">
        A little more about me
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
        {title}
        <span className="text-teal-300">.</span>
      </h2>
      {subtitle && (
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;