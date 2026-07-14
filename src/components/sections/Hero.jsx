import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import TEXT_TRANSITION, {
  presets,
} from "react-text-transition";

import portfolio from "../../data/portfolio";
import { techStack } from "../../data/techStack";

import Container from "../common/Container";
import Button from "../common/Button";
import StatCard from "../common/StatCard";
import TechBadge from "../common/TechBadge";

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % portfolio.roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center py-24"
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-green-600 bg-green-500/10 px-4 py-2 text-sm text-green-400 mb-8">
              🟢 {portfolio.availability}
            </span>

            <p className="text-sky-400 text-lg mb-4">
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              {portfolio.name}
            </h1>

            <h2 className="text-2xl text-slate-300 mt-5">
              {portfolio.title}
            </h2>

            <div className="text-sky-400 text-2xl font-semibold mt-6 h-10">
              <TEXT_TRANSITION springConfig={presets.gentle}>
                {portfolio.roles[index]}
              </TEXT_TRANSITION>
            </div>

            <p className="text-slate-400 leading-8 mt-8 max-w-xl">
              {portfolio.intro}
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <Button href="#projects">
                View My Work
              </Button>

              <Button
                href="#contact"
                variant="secondary"
              >
                Contact Me
              </Button>
            </div>

            <div className="flex flex-wrap gap-3 mt-12">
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
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-6"
          >
            <div className="aspect-square rounded-full border border-slate-700 bg-slate-900 flex items-center justify-center text-7xl font-bold text-sky-400">
              WM
            </div>

            <div className="grid grid-cols-2 gap-4">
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