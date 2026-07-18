import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCheckCircle,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";

function FeaturedProject() {
  return (
    <section
      id="featured-project"
      className="py-24"
    >
      <Container>
        <SectionTitle
          title="Featured Project"
          subtitle="A project that showcases my ability to build practical software solutions."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-14 items-center rounded-3xl border border-slate-700 bg-slate-900/60 p-8"
        >
          {/* LEFT */}

          <div className="flex items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 min-h-[420px]">

            <div className="text-center">

              <h2 className="text-5xl font-black text-sky-400">
                EduSupply
              </h2>

              <p className="mt-4 text-slate-300">
                Screenshot Coming Soon
              </p>

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <span className="rounded-full bg-sky-500/10 px-4 py-2 text-sky-300">
              Full Stack Web Application
            </span>

            <h2 className="mt-6 text-4xl font-bold">
              EduSupply Connect
            </h2>

            <p className="mt-6 text-slate-400 leading-8">
              EduSupply Connect is a procurement platform
              that connects schools with suppliers through
              a simple and modern web application.
            </p>

            <div className="mt-10">

              <h3 className="text-xl font-semibold mb-4">
                The Problem
              </h3>

              <p className="text-slate-400 leading-8">
                Schools often struggle to manage procurement
                requests efficiently while suppliers have
                limited visibility of opportunities.
              </p>

            </div>

            <div className="mt-10">

              <h3 className="text-xl font-semibold mb-4">
                My Solution
              </h3>

              <p className="text-slate-400 leading-8">
                I designed and developed a full-stack platform
                where schools can post requests,
                suppliers can submit quotations,
                and administrators can oversee
                the complete procurement process.
              </p>

            </div>

            <div className="mt-10">

              <h3 className="text-xl font-semibold mb-5">
                Key Features
              </h3>

              <div className="grid gap-4">

                {[
                  "Secure Authentication",
                  "Tender Management",
                  "Quotation Submission",
                  "Admin Dashboard",
                  "Responsive Interface",
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <FaCheckCircle className="text-green-400" />

                    <span>{feature}</span>

                  </div>
                ))}

              </div>

            </div>

            <div className="flex flex-wrap gap-3 mt-10">

              {[
                "React",
                "Node.js",
                "Express",
                "MySQL",
                "REST API",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-700 px-4 py-2 text-sm"
                >
                  {tech}
                </span>
              ))}

            </div>

            <div className="flex gap-4 mt-10">

              <Button href="#">
                <FaGithub className="mr-2" />
                GitHub
              </Button>

              <Button
                href="#"
                variant="secondary"
              >
                <FaExternalLinkAlt className="mr-2" />
                Live Demo
              </Button>

            </div>

          </div>

        </motion.div>
      </Container>
    </section>
  );
}

export default FeaturedProject;