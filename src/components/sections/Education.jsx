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
    qualification: "Postgraduate Diploma in Information Technology",
    institution: "Central University of Technology",
    year: "2026",
    status: "Completed · Results available · Certificate pending graduation in 2027",
  },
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
          subtitle="A strong academic foundation in information technology, software development and applied problem solving."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item, index) => (
            <motion.div
              key={item.qualification}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-7 shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-teal-400/50"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-400/10">
                <FaGraduationCap className="text-2xl text-teal-300" />
              </div>

              <h3 className="text-xl font-bold leading-snug text-white">
                {item.qualification}
              </h3>

              <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
                <FaUniversity className="text-teal-300" />
                <span>{item.institution}</span>
              </div>

              <div className="mt-2 flex items-center gap-2 text-sm text-slate-400">
                <FaCalendarAlt className="text-teal-300" />
                <span>{item.year}</span>
              </div>

              <p className="mt-5 inline-flex rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-2 text-xs font-medium leading-relaxed text-teal-200">
                {item.status}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Education;