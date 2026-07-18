import { motion } from "framer-motion";

import portfolio from "../../data/portfolio";
import { techStack } from "../../data/techStack";

import Container from "../common/Container";
import Button from "../common/Button";
import StatCard from "../common/StatCard";
import TechBadge from "../common/TechBadge";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"></div>

        <div className="absolute bottom-20 right-20 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl"></div>
      </div>

      <Container>
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center rounded-full border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400">
              🟢 {portfolio.availability}
            </span>

            <p className="mt-8 text-sky-400 text-lg">
              Hello, I'm
            </p>

            <h1 className="mt-2 text-5xl md:text-7xl font-black tracking-tight leading-tight">
              {portfolio.name}
            </h1>

            <h2 className="mt-5 text-2xl text-slate-300">
              {portfolio.title}
            </h2>

            <div className="mt-8 flex flex-wrap gap-3">
              {portfolio.roles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-sky-500/20 bg-sky-500/10 px-4 py-2 text-sm text-sky-300"
                >
                  {role}
                </span>
              ))}
            </div>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
              {portfolio.intro}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="#featured-project">
                View My Work
              </Button>

              <Button
                href="#contact"
                variant="secondary"
              >
                Contact Me
              </Button>
            </div>

            <div className="mt-14 flex flex-wrap gap-3">
              {techStack.map((tech) => (
                <TechBadge
                  key={tech.name}
                  icon={tech.icon}
                  name={tech.name}
                />
              ))}
            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="relative">

              <div className="mx-auto flex h-80 w-80 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-8xl font-black text-sky-400 shadow-2xl">
                WM
              </div>

            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">

              {portfolio.stats.map((stat) => (
                <StatCard
                  key={stat.label}
                  end={stat.end}
                  suffix={stat.suffix}
                  label={stat.label}
                />
              ))}

            </div>

          </motion.div>

        </div>
      </Container>
    </section>
  );
}

export default Hero;