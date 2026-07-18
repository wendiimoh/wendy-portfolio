import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
} from "react-icons/fa";

import Container from "../common/Container";

function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">

          <div>

            <h2 className="text-3xl font-black">
              Wendy
              <span className="text-sky-400">.</span>
            </h2>

            <p className="mt-3 text-slate-400">
              Information Technology Graduate
            </p>

            <p className="text-slate-500 mt-2">
              Frontend Developer • IT Support • Problem Solver
            </p>

          </div>

          <div className="flex gap-5 text-2xl">

            <a
              href="https://github.com/wendiimoh"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/wendy-mohapi-834092272"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-400 transition"
            >
              <FaLinkedin />
            </a>

          </div>

          <button
            onClick={scrollToTop}
            className="
              w-12
              h-12
              rounded-full
              bg-sky-500
              text-slate-950
              flex
              items-center
              justify-center
              hover:bg-sky-400
              transition
            "
          >
            <FaArrowUp />
          </button>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-8 text-center">

          <p className="text-slate-500">
            © {year} Wendy Mohapi.
            Designed & Developed with React & Tailwind CSS.
          </p>

        </div>
      </Container>
    </footer>
  );
}

export default Footer;