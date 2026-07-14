import { motion } from "framer-motion";
import { learning } from "../../data/learning";

function CurrentlyLearning() {
  return (
    <section id="learning" className="min-h-screen">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 mb-12">
          Currently Learning
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {learning.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-800 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold text-sky-400 mb-4">
                {item.title}
              </h3>

              <p className="text-gray-300 leading-7">
                {item.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CurrentlyLearning;