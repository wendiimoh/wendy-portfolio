import { motion } from "framer-motion";
import { FaCode, FaPeopleArrowsLeftRight, FaRegLightbulb, FaMagnifyingGlass } from "react-icons/fa6";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const strengths = [
  { icon: FaCode, title: "Frontend foundations", description: "React, JavaScript, HTML and CSS, with a focus on responsive and accessible interfaces." },
  { icon: FaMagnifyingGlass, title: "Analytical thinking", description: "Breaking down requirements, investigating issues and approaching problems methodically." },
  { icon: FaPeopleArrowsLeftRight, title: "Collaboration", description: "Clear communication, reliable follow-through and a willingness to learn from a team." },
  { icon: FaRegLightbulb, title: "Curiosity", description: "A genuine interest in how products work and how technology can improve everyday processes." },
];

function Services() {
  return (
    <section id="what-i-bring" className="py-24">
      <Container>
        <SectionTitle title="How I work" subtitle="A few principles I bring to learning, collaboration and building software." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {strengths.map((item, index) => {
            const Icon = item.icon;
            return <motion.article key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-white/10 bg-slate-900/55 p-6 hover:border-teal-300/40">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-300/10 text-xl text-teal-300"><Icon /></div>
              <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
            </motion.article>;
          })}
        </div>
      </Container>
    </section>
  );
}

export default Services;