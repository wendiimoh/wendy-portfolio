import { motion } from "framer-motion";
import { skills } from "../../data/skills";

function Skills() {
  return (
    <section id="skills" className="min-h-screen">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 mb-14">
          Skills
        </h2>

        <div className="space-y-12">
          {skills.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl mb-6 text-white">
                {group.category}
              </h3>

              <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">

                {group.items.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <motion.div
                      whileHover={{
                        scale: 1.05,
                        y: -8,
                      }}
                      key={skill.name}
                      className="bg-slate-800 rounded-2xl p-8 text-center shadow-lg"
                    >
                      <Icon className="text-5xl text-sky-400 mx-auto mb-5" />

                      <h4 className="font-semibold">
                        {skill.name}
                      </h4>
                    </motion.div>
                  );
                })}

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;