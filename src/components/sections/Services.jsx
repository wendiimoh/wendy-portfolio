import { motion } from "framer-motion";
import { services } from "../../data/services";

function Services() {
  return (
    <section id="services" className="min-h-screen">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-sky-400 mb-12">
          What I Can Offer
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-slate-800 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold text-sky-400 mb-4">
                {service.title}
              </h3>

              <p className="text-gray-300 leading-7">
                {service.description}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;