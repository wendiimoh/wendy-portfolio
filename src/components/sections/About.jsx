import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaTools,
  FaLightbulb,
  FaGraduationCap,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const strengths = [
  {
    icon: FaLaptopCode,
    title: "Frontend Development",
    description:
      "Building responsive and user-friendly web applications using React, JavaScript and modern web technologies.",
  },
  {
    icon: FaTools,
    title: "IT Support",
    description:
      "Providing technical support, troubleshooting hardware and software issues, and assisting users effectively.",
  },
  {
    icon: FaLightbulb,
    title: "Problem Solving",
    description:
      "I enjoy analysing technical challenges and creating practical software solutions.",
  },
  {
    icon: FaGraduationCap,
    title: "Continuous Learning",
    description:
      "Committed to learning new technologies and continuously improving my technical skills.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="py-24"
    >
      <Container>
        <SectionTitle
          title="My Story"
          subtitle="A little about who I am and what drives me."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold mb-6">
              Information Technology Graduate
            </h3>

            <p className="text-slate-400 leading-8 mb-6">
              I am an Information Technology graduate with a strong interest in
              frontend development, IT support, and building software that
              solves real-world problems.
            </p>

            <p className="text-slate-400 leading-8 mb-6">
              Throughout my studies I have worked on projects involving React,
              JavaScript, Flutter, Firebase and MySQL while continuously
              improving my programming and problem-solving skills.
            </p>

            <p className="text-slate-400 leading-8">
              I am currently seeking a graduate or junior IT opportunity where
              I can contribute, learn from experienced professionals and grow
              into a well-rounded software developer.
            </p>
          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid gap-6"
          >
            {strengths.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6 hover:border-sky-500 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center">
                      <Icon className="text-sky-400 text-2xl" />
                    </div>

                    <div>
                      <h4 className="text-xl font-semibold mb-2">
                        {item.title}
                      </h4>

                      <p className="text-slate-400">
                        {item.description}
                      </p>
                    </div>

                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </Container>
    </section>
  );
}

export default About;