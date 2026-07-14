import { motion } from "framer-motion";
import { whyHireMe } from "../../data/whyHireMe";
import Container from "../common/Container";
import Card from "../common/Card";
import SectionTitle from "../common/SectionTitle";

function WhyHireMe() {
  return (
    <section id="why-hire-me" className="py-24">
      <Container>
        <SectionTitle
          title="Why Hire Me"
          subtitle="The qualities I bring to a graduate or junior IT role."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {whyHireMe.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card>
                <div className="text-5xl mb-4">{item.icon}</div>

                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-400">
                  {item.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default WhyHireMe;