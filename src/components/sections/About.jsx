import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-5xl font-bold text-sky-400 mb-8">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-16">

          <div>
            <p className="text-gray-300 text-lg leading-9">
              I'm an Information Technology graduate passionate about
              developing modern web applications, solving technical
              challenges, and creating digital solutions that improve
              people's lives.

              <br /><br />

              I enjoy frontend development with React, IT support,
              learning new technologies, and working on projects that
              combine creativity with problem-solving.

              <br /><br />

              My goal is to grow into a software developer who builds
              scalable, user-friendly applications while continuously
              expanding my technical knowledge.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-800 rounded-2xl p-6">
              <h3 className="text-sky-400 text-4xl font-bold">10+</h3>
              <p className="mt-3 text-gray-400">
                Technologies Learned
              </p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6">
              <h3 className="text-sky-400 text-4xl font-bold">4+</h3>
              <p className="mt-3 text-gray-400">
                Portfolio Projects
              </p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6">
              <h3 className="text-sky-400 text-4xl font-bold">2</h3>
              <p className="mt-3 text-gray-400">
                IT Qualifications
              </p>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6">
              <h3 className="text-sky-400 text-4xl font-bold">∞</h3>
              <p className="mt-3 text-gray-400">
                Passion for Learning
              </p>
            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
}

export default About;