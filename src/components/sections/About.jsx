import { motion } from "framer-motion";
import { FaCode, FaLightbulb, FaGraduationCap } from "react-icons/fa";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const highlights = [
  { icon: FaCode, title: "Build with intention", description: "I enjoy turning requirements and ideas into clear, responsive interfaces and useful application features." },
  { icon: FaLightbulb, title: "Solve real problems", description: "My project work is driven by practical challenges, thoughtful user experiences and continuous improvement." },
  { icon: FaGraduationCap, title: "Keep learning", description: "My IT studies and hands-on projects have given me a foundation I continue to strengthen through building." },
];

function About() {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionTitle title="A little about me" subtitle="Curious by nature. Practical in how I build. Always learning." />
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-2xl font-semibold leading-relaxed text-white">I’m an IT graduate focused on growing as a software developer, with a particular interest in frontend engineering.</p>
            <p className="mt-6 leading-8 text-slate-400">I enjoy creating interfaces that feel intuitive and building applications that make everyday processes easier. Through academic and personal projects, I have explored web and mobile development, databases and Python-based applications.</p>
            <p className="mt-5 leading-8 text-slate-400">I’m looking for an opportunity to contribute to a development team, learn from experienced engineers and keep turning what I learn into working software.</p>
          </motion.div>
          <div className="grid gap-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return <motion.article key={item.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 transition hover:border-teal-300/40">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-300/10 text-xl text-teal-300"><Icon /></div>
                  <div><h3 className="text-lg font-semibold text-white">{item.title}</h3><p className="mt-2 leading-7 text-slate-400">{item.description}</p></div>
                </div>
              </motion.article>;
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;