import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";

const links = [
  { name: "Home", to: "home" },
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Projects", to: "featured-project" },
  { name: "Journey", to: "career" },
  { name: "Contact", to: "contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-xl border-b border-slate-800"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link
          to="home"
          smooth
          duration={500}
          className="cursor-pointer"
        >
          <h1 className="text-2xl font-black tracking-tight">
            Wendy<span className="text-sky-400">.</span>
          </h1>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth
              spy
              offset={-80}
              duration={500}
              activeClass="text-sky-400"
              className="cursor-pointer text-slate-300 hover:text-sky-400 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          to="contact"
          smooth
          offset={-80}
          duration={500}
          className="hidden md:inline-flex cursor-pointer rounded-xl bg-sky-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Hire Me
        </Link>
      </div>
    </motion.nav>
  );
}

export default Navbar;