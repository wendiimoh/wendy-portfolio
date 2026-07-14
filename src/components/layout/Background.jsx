function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">

      <div className="absolute w-96 h-96 bg-sky-500/20 rounded-full blur-3xl top-20 left-20 animate-pulse"></div>

      <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl bottom-20 right-20 animate-pulse"></div>

    </div>
  );
}

export default Background;