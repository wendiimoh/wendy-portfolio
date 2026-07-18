import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaHeadset,
  FaLightbulb,
  FaUsers,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const strengths = [
  {
    icon: FaLaptopCode,
    title: "Frontend Development",
    description:
      "Building responsive and user-friendly web applications using React, JavaScript, HTML and CSS.",
  },
  {
    icon: FaHeadset,
    title: "IT Support",
    description:
      "Troubleshooting hardware and software issues while providing excellent technical support.",
  },
  {
    icon: FaLightbulb,
    title: "Problem Solving",
    description:
      "Enjoy analysing challenges and creating practical, efficient software solutions.",
  },
  {
    icon: FaUsers,
    title: "Team Collaboration",
    description:
      "Working effectively with others, communicating clearly and contributing to shared goals.",
  },
];

function Services() {
  return (
    <section id="what-i-bring" className="py-24">
      <Container>
        <SectionTitle
          title="What I Bring"
          subtitle="The skills, mindset and qualities I bring to every opportunity."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="rounded-3xl border border-slate-700 bg-slate-900/60 p-8 hover:border-sky-500 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-sky-500/10 flex items-center justify-center mb-6">
                  <Icon className="text-3xl text-sky-400" />
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-slate-400 leading-7">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Services;