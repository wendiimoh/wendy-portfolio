import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import featuredProject from "../../data/featuredProject";

function FeaturedProject() {
  return (
    <section id="featured-project" className="py-24">
      <Container>
        <SectionTitle title="Project spotlight" subtitle="A closer look at one of the application concepts in my portfolio." />
        <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/65">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="flex min-h-[320px] flex-col justify-between bg-gradient-to-br from-teal-400/20 via-cyan-500/10 to-slate-900 p-8 sm:p-10">
              <span className="w-fit rounded-full border border-teal-300/20 bg-slate-950/40 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-teal-200">Application concept</span>
              <div><p className="font-mono text-sm text-teal-200">01 / Featured work</p><h3 className="mt-4 text-4xl font-black text-white">EduSupply<br /><span className="text-teal-300">Connect</span></h3><p className="mt-4 max-w-sm text-slate-300">{featuredProject.tagline}</p></div>
              <p className="font-mono text-xs text-slate-400">React · Node.js · MySQL</p>
            </div>
            <div className="p-8 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-300">The idea</p>
              <h3 className="mt-3 text-2xl font-bold text-white">{featuredProject.title}</h3>
              <p className="mt-4 leading-8 text-slate-400">{featuredProject.description}</p>
              <h4 className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-slate-300">Planned platform capabilities</h4>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {featuredProject.features.map((feature) => <div key={feature} className="flex items-start gap-3 text-sm text-slate-300"><FaCheckCircle className="mt-0.5 shrink-0 text-teal-300" /><span>{feature}</span></div>)}
              </div>
              <div className="mt-8 flex flex-wrap gap-2">{featuredProject.technologies.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">{tech}</span>)}</div>
              <p className="mt-7 text-xs leading-6 text-slate-500">Project description reflects the current portfolio write-up. Repository and live-demo links will be added once the project URLs are confirmed.</p>
            </div>
          </div>
        </motion.article>
      </Container>
    </section>
  );
}

export default FeaturedProject;