function TechBadge({
  icon: Icon,
  name,
}) {
  return (
    <div
      className="
        flex
        items-center
        gap-2
        rounded-full
        border
        border-slate-700
        bg-slate-900/60
        px-4
        py-2
        transition-all
        duration-300
        hover:border-sky-400
        hover:-translate-y-1
      "
    >
      <Icon className="text-sky-400 text-lg" />

      <span className="text-sm">
        {name}
      </span>
    </div>
  );
}

export default TechBadge;