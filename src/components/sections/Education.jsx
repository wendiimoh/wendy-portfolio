import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaUniversity,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const education = [
  {
    qualification: "Advanced Diploma in Information Technology",
    institution: "Central University of Technology",
    year: "2025",
    status: "Completed",
  },
  {
    qualification: "Diploma in Information Technology",
    institution: "Central University of Technology",
    year: "2024",
    status: "Completed",
  },
  {
    qualification: "National Senior Certificate",
    institution: "Abbotts College Northcliff",
    year: "2017",
    status: "Completed",
  },
];

function Education() {
  return (
    <section id="education" className="py-24">
      <Container>
        <SectionTitle
          title="Education & Qualifications"
          subtitle="My academic journey and qualifications."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {education.map((item, index) => (
            <motion.div
              key={item.qualification}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="rounded-3xl border border-slate-700 bg-slate-900/60 p-8 hover:border-sky-500 transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-2xl bg-sky-500/10 flex items-center justify-center mb-6">
                <FaGraduationCap className="text-3xl text-sky-400" />
              </div>

              <h3 className="text-2xl font-bold leading-tight">
                {item.qualification}
              </h3>

              <div className="flex items-center gap-2 mt-6 text-slate-400">
                <FaUniversity />
                <span>{item.institution}</span>
              </div>

              <div className="flex items-center gap-2 mt-3 text-slate-400">
                <FaCalendarAlt />
                <span>{item.year}</span>
              </div>

              <div className="mt-6 inline-flex rounded-full bg-green-500/10 border border-green-500/30 px-4 py-2 text-green-400 text-sm">
                {item.status}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Education;