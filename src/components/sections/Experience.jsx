import { motion } from "framer-motion";
import { experience } from "../../data/experience";

function Experience() {
  return (
    <section id="experience" className="min-h-screen">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 mb-16">
          Experience
        </h2>

        <div className="relative border-l-2 border-sky-500 ml-6">

          {experience.map((job, index) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-16 ml-10"
            >
              <span className="absolute -left-3 w-6 h-6 bg-sky-400 rounded-full"></span>

              <p className="text-sky-400 font-semibold">
                {job.year}
              </p>

              <h3 className="text-2xl font-bold mt-2">
                {job.title}
              </h3>

              <h4 className="text-gray-400 mb-4">
                {job.company}
              </h4>

              <p className="text-gray-300 leading-7">
                {job.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Experience;