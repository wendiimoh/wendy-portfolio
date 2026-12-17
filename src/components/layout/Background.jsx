function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-teal-500/10 blur-[120px]" />
      <div className="absolute -right-40 top-[38%] h-[28rem] w-[28rem] rounded-full bg-emerald-400/[0.07] blur-[120px]" />
      <div className="absolute bottom-[-12rem] left-[35%] h-[24rem] w-[24rem] rounded-full bg-teal-700/10 blur-[110px]" />
      <div className="absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:72px_72px]" />
    </div>
  );
}

export default Background;