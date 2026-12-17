import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = "cursor-pointer text-sm font-medium text-slate-300 transition hover:text-teal-300";

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-white/10 bg-[#071311]/90 shadow-lg shadow-black/10 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link to="home" smooth duration={500} className="cursor-pointer" onClick={() => setMenuOpen(false)}>
          <span className="text-2xl font-black tracking-tight text-white">
            Wendy<span className="text-teal-300">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth
              spy
              offset={-80}
              duration={500}
              activeClass="!text-teal-300"
              className={linkClass}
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
          className="hidden cursor-pointer rounded-full bg-teal-300 px-5 py-2.5 text-sm font-bold text-teal-950 transition hover:bg-teal-200 md:inline-flex"
        >
          Let's talk <span className="ml-2">↗</span>
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-lg border border-white/10 p-3 text-teal-200 transition hover:bg-white/5 md:hidden"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 px-6 py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                smooth
                offset={-80}
                duration={500}
                onClick={() => setMenuOpen(false)}
                className={linkClass}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </motion.nav>
  );
}

export default Navbar;