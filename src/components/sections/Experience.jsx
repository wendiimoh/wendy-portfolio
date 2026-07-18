import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const experience = [
  {
    company: "Mohapi Training Solutions",
    role: "Student Accommodation Administrator",
    period: "2025 - Present",
    location: "South Africa",
    responsibilities: [
      "Managed student accommodation administration and tenant records.",
      "Handled tenant communication and support.",
      "Coordinated day-to-day accommodation operations.",
      "Maintained accurate documentation and reporting.",
    ],
  },
  {
    company: "Bakgwetsi ba Katlego",
    role: "Restaurant Operations Assistant",
    period: "2023 - 2025",
    location: "South Africa",
    responsibilities: [
      "Delivered excellent customer service.",
      "Assisted with daily restaurant operations.",
      "Worked effectively within a fast-paced team.",
      "Handled cash and point-of-sale transactions.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="py-24">
      <Container>
        <SectionTitle
          title="Professional Experience"
          subtitle="Experience that strengthened my communication, organisation and problem-solving skills."
        />

        <div className="space-y-8">
          {experience.map((job, index) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="rounded-3xl border border-slate-700 bg-slate-900/60 p-8 hover:border-sky-500 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:justify-between gap-8">

                {/* Left */}

                <div className="lg:w-1/3">

                  <div className="flex items-center gap-3 text-sky-400 mb-3">
                    <FaBriefcase />
                    <span className="font-semibold">
                      {job.role}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold">
                    {job.company}
                  </h3>

                  <div className="flex items-center gap-2 mt-4 text-slate-400">
                    <FaCalendarAlt />
                    <span>{job.period}</span>
                  </div>

                  <div className="flex items-center gap-2 mt-2 text-slate-400">
                    <FaMapMarkerAlt />
                    <span>{job.location}</span>
                  </div>

                </div>

                {/* Right */}

                <div className="lg:w-2/3">

                  <h4 className="text-lg font-semibold mb-5">
                    Key Responsibilities
                  </h4>

                  <div className="space-y-4">
                    {job.responsibilities.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-3"
                      >
                        <FaCheckCircle className="text-green-400 mt-1" />

                        <p className="text-slate-400 leading-7">
                          {item}
                        </p>

                      </div>
                    ))}
                  </div>

                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Experience;