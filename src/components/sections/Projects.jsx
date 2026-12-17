import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../../data/projects";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

function Projects() {
  return (
    <section id="projects" className="py-24">
      <Container>
        <SectionTitle title="Selected projects" subtitle="A selection of academic and personal work across web and mobile development." />
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} whileHover={{ y: -5 }} className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 transition hover:border-teal-300/40">
              <div className="relative flex min-h-48 items-end overflow-hidden bg-gradient-to-br from-teal-400/20 via-cyan-500/10 to-slate-900 p-7">
                <div className="absolute -right-8 -top-12 h-44 w-44 rounded-full border border-teal-200/10 transition duration-500 group-hover:scale-110" />
                <div className="absolute -right-1 top-5 h-28 w-28 rounded-full border border-teal-200/10" />
                <p className="relative font-mono text-xs uppercase tracking-[0.2em] text-teal-200">Project {String(index + 1).padStart(2, "0")}</p>
                <h3 className="relative ml-4 text-2xl font-bold text-white">{project.title}</h3>
              </div>
              <div className="p-7">
                <p className="leading-7 text-slate-400">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">{project.technologies.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">{tech}</span>)}</div>
                {(project.github && project.github !== "#" || project.live && project.live !== "#") && <div className="mt-7 flex flex-wrap gap-4 border-t border-white/10 pt-5">
                  {project.github && project.github !== "#" && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-teal-200 transition hover:text-teal-100"><FaGithub /> Source code</a>}
                  {project.live && project.live !== "#" && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-teal-200 transition hover:text-teal-100"><FaExternalLinkAlt /> Live preview</a>}
                </div>}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Projects;