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
          title="Let's build something meaningful"
          subtitle="Interested in working together or discussing an opportunity? I'd be glad to connect."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-2xl shadow-black/20 md:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
                Get in touch
              </p>
              <h3 className="mt-4 text-3xl font-bold text-white">
                Have a project or opportunity?
              </h3>
              <p className="mt-5 max-w-lg leading-8 text-slate-400">
                I'm open to graduate and junior software development
                opportunities, particularly in frontend development and
                building practical digital products.
              </p>

              <div className="mt-9 space-y-5 text-slate-300">
                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-teal-300" />
                  <a href="mailto:wendiimoh@gmail.com" className="transition hover:text-teal-300">
                    wendiimoh@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <FaLinkedin className="text-teal-300" />
                  <a
                    href="https://linkedin.com/in/wendy-mohapi-834092272"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-teal-300"
                  >
                    LinkedIn Profile
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <FaGithub className="text-teal-300" />
                  <a
                    href="https://github.com/wendiimoh"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-teal-300"
                  >
                    GitHub Profile
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <FaMapMarkerAlt className="text-teal-300" />
                  <span>Cape Town, South Africa</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-black/20 p-7 md:p-8">
              <h3 className="text-2xl font-bold text-white">
                Let's start a conversation.
              </h3>
              <p className="mt-4 leading-7 text-slate-400">
                Reach out to discuss a role, collaboration or software idea.
                You can also explore my code and projects on GitHub.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="mailto:wendiimoh@gmail.com">
                  <FaEnvelope className="mr-2" />
                  Email me
                </Button>
                <Button href="https://github.com/wendiimoh" variant="secondary">
                  <FaGithub className="mr-2" />
                  GitHub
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