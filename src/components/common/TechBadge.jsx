function TechBadge({ icon: Icon, name }) {
  return (
    <div
      className="
      flex items-center gap-2
      rounded-full
      border border-slate-700
      bg-slate-900/60
      px-5
      py-3
      transition
      hover:scale-105
      hover:border-sky-400
    "
    >
      <Icon className="text-sky-400 text-xl" />

      <span>{name}</span>
    </div>
  );
}

export default TechBadge;