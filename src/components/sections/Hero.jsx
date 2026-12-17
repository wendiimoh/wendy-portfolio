import { motion } from "framer-motion";
import portfolio from "../../data/portfolio";
import { techStack } from "../../data/techStack";
import Container from "../common/Container";
import Button from "../common/Button";
import StatCard from "../common/StatCard";
import TechBadge from "../common/TechBadge";

function Hero() {
  return (
    <section id="home" className="relative flex min-h-[92vh] items-center overflow-hidden pb-20 pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-24 h-72 w-72 rounded-full bg-teal-400/10 blur-[110px]" />
        <div className="absolute bottom-10 right-[8%] h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/[0.08] px-4 py-2 text-sm text-teal-200">
              <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_12px_rgba(94,234,212,0.8)]" />
              {portfolio.availability}
            </span>
            <p className="mt-9 text-lg font-medium text-teal-300">Hello, I’m</p>
            <h1 className="mt-3 text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">{portfolio.name}<span className="text-teal-300">.</span></h1>
            <h2 className="mt-5 max-w-2xl text-xl font-medium leading-relaxed text-slate-300 sm:text-2xl">{portfolio.title}</h2>
            <div className="mt-7 flex flex-wrap gap-2">
              {portfolio.roles.map((role) => <span key={role} className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm text-slate-300">{role}</span>)}
            </div>
            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">{portfolio.intro}</p>
            <p className="mt-4 text-sm text-slate-500">{portfolio.location} · Open to hybrid and onsite opportunities</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="#projects">Explore my work</Button>
              <Button href="#contact" variant="secondary">Let’s connect</Button>
            </div>
            <div className="mt-10 flex flex-wrap gap-2.5">
              {techStack.slice(0, 8).map((tech) => <TechBadge key={tech.name} icon={tech.icon} name={tech.name} />)}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.7 }} className="mx-auto w-full max-w-md">
            <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/75 p-5 shadow-2xl shadow-black/30 backdrop-blur">
              <div className="flex items-center gap-2 border-b border-white/10 px-2 pb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" /><span className="h-2.5 w-2.5 rounded-full bg-teal-300/80" />
                <span className="ml-auto font-mono text-xs text-slate-500">wendy-mohapi.dev</span>
              </div>
              <div className="px-3 py-8">
                <p className="font-mono text-sm text-teal-300">{"// building with purpose"}</p>
                <p className="mt-5 text-3xl font-bold text-white">Ideas into<br /><span className="text-teal-300">working software.</span></p>
                <div className="mt-8 space-y-3 font-mono text-sm">
                  <p className="text-slate-500"><span className="text-violet-300">const</span> developer = {"{"}</p>
                  <p className="pl-5 text-slate-300">focus: <span className="text-amber-200">"Frontend & React"</span>,</p>
                  <p className="pl-5 text-slate-300">approach: <span className="text-amber-200">"User-focused"</span>,</p>
                  <p className="pl-5 text-slate-300">basedIn: <span className="text-amber-200">"Cape Town"</span></p>
                  <p className="text-slate-500">{"}"}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                {portfolio.stats.slice(0, 2).map((stat) => <StatCard key={stat.label} end={stat.end} suffix={stat.suffix} label={stat.label} />)}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;