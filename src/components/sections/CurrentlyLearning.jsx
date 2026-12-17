import { motion } from "framer-motion";
import { learning } from "../../data/learning";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

function CurrentlyLearning() {
  return (
    <section id="learning" className="py-24">
      <Container>
        <SectionTitle title="Currently exploring" subtitle="The areas I’m actively strengthening as I continue developing my engineering skills." />
        <div className="grid gap-5 md:grid-cols-2">
          {learning.map((item, index) => (
            <motion.article key={item.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-white/10 bg-slate-900/60 p-7 transition hover:-translate-y-1 hover:border-teal-300/40">
              <div className="mb-5 h-1 w-12 rounded-full bg-teal-300" />
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CurrentlyLearning;