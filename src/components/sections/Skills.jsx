import { motion } from "framer-motion";
import { skills } from "../../data/skills";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

function Skills() {
  return (
    <section id="skills" className="py-24">
      <Container>
        <SectionTitle
          title="Tools I work with"
          subtitle="Technologies I've used across coursework, personal projects and hands-on experimentation."
        />

        <div className="space-y-12">
          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="mb-5 flex items-center gap-4">
                <span className="h-px w-8 bg-teal-400" />
                <h3 className="text-lg font-semibold text-white">{group.category}</h3>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {group.items.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      whileHover={{ y: -5 }}
                      key={skill.name}
                      className="group rounded-2xl border border-white/[0.08] bg-white/[0.035] p-5 text-center transition-colors hover:border-teal-300/40 hover:bg-teal-300/[0.06] sm:p-7"
                    >
                      <Icon className="mx-auto mb-4 text-3xl text-slate-400 transition-colors group-hover:text-teal-300 sm:text-4xl" />
                      <h4 className="text-sm font-medium text-slate-200">{skill.name}</h4>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;