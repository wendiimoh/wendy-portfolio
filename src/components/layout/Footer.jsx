import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import Container from "../common/Container";

function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-10">
      <Container>
        <div className="flex flex-col items-center justify-between gap-7 sm:flex-row">
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-black text-white">Wendy<span className="text-teal-300">.</span></h2>
            <p className="mt-2 text-sm text-slate-400">Software Developer · Cape Town, South Africa</p>
          </div>
          <div className="flex items-center gap-5 text-xl text-slate-400">
            <a href="https://github.com/wendiimoh" target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-teal-300"><FaGithub /></a>
            <a href="https://linkedin.com/in/wendy-mohapi-834092272" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-teal-300"><FaLinkedin /></a>
            <button onClick={scrollToTop} aria-label="Back to top" className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-teal-300 transition hover:border-teal-300/50 hover:bg-teal-300/10"><FaArrowUp /></button>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-center text-xs text-slate-500">© {year} Wendy Mohapi. Built with React and Tailwind CSS.</div>
      </Container>
    </footer>
  );
}

export default Footer;