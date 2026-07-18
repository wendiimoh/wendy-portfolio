import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";

function Contact() {
  return (
    <section id="contact" className="py-24">
      <Container>
        <SectionTitle
          title="Let's Work Together"
          subtitle="I'm currently looking for graduate and junior IT opportunities. Feel free to get in touch."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-slate-700 bg-slate-900/60 p-10"
        >
          <div className="grid lg:grid-cols-2 gap-10">

            {/* Left */}

            <div>

              <h3 className="text-3xl font-bold">
                Let's build something great.
              </h3>

              <p className="mt-6 text-slate-400 leading-8">
                Whether you have a graduate opportunity,
                junior developer role or IT support position,
                I'd love to hear from you.
              </p>

              <div className="mt-10 space-y-5">

                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-sky-400" />
                  <span>wendiimoh@gmail.com</span>
                </div>

                <div className="flex items-center gap-4">
                  <FaLinkedin className="text-sky-400" />
                  <a
                    href="https://linkedin.com/in/wendy-mohapi-834092272"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sky-400"
                  >
                    LinkedIn Profile
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <FaGithub className="text-sky-400" />
                  <a
                    href="https://github.com/wendiimoh"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sky-400"
                  >
                    GitHub Profile
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <FaMapMarkerAlt className="text-sky-400" />
                  <span>South Africa</span>
                </div>

              </div>

            </div>

            {/* Right */}

            <div className="rounded-3xl bg-slate-950 p-8 border border-slate-800">

              <h3 className="text-2xl font-bold">
                Ready to connect?
              </h3>

              <p className="mt-5 text-slate-400 leading-8">
                Download my CV or contact me directly to discuss
                graduate opportunities, junior developer roles,
                IT support positions or internships.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Button href="/documents/Wendy-Mohapi-CV.pdf">
                  Download CV
                </Button>

                <Button
                  href="mailto:YOUR EMAIL"
                  variant="secondary"
                >
                  Send Email
                </Button>

              </div>

            </div>

          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default Contact;