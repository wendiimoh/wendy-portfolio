function StatCard({ end, suffix = "", label }) {
  return (
    <div className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 backdrop-blur-sm">
      <h3 className="text-4xl font-bold text-sky-400">
        {end}
        {suffix}
      </h3>

      <p className="mt-3 text-slate-400">
        {label}
      </p>
    </div>
  );
}

export default StatCard;