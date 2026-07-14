function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-14">
      <h2 className="text-4xl md:text-5xl font-bold text-sky-400">
        {title}
      </h2>

      {subtitle && (
        <p className="text-gray-400 mt-4 max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;