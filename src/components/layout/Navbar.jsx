import { Link } from "react-scroll";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-2xl font-bold text-sky-400">
          Wendy<span className="text-white">.</span>
        </h1>

        <div className="flex gap-8 text-gray-300">

          <Link to="about" smooth duration={500} className="cursor-pointer hover:text-sky-400">
            About
          </Link>

          <Link to="skills" smooth duration={500} className="cursor-pointer hover:text-sky-400">
            Skills
          </Link>

          <Link to="projects" smooth duration={500} className="cursor-pointer hover:text-sky-400">
            Projects
          </Link>

          <Link to="contact" smooth duration={500} className="cursor-pointer hover:text-sky-400">
            Contact
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;