import CountUp from "react-countup";

function StatCard({ end, suffix = "", label }) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-6 text-center">
      <h3 className="text-4xl font-bold text-sky-400">
        <CountUp end={end} duration={2} />
        {suffix}
      </h3>

      <p className="mt-2 text-slate-400">
        {label}
      </p>
    </div>
  );
}

export default StatCard;