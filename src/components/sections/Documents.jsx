import { motion } from "framer-motion";
import {
  FaFilePdf,
  FaDownload,
  FaEye,
  FaGraduationCap,
} from "react-icons/fa";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

const documents = [
  {
    title: "Curriculum Vitae",
    description: "My latest professional CV.",
    icon: FaFilePdf,
    view: "/documents/Wendy-Mohapi-CV.pdf",
    download: "/documents/Wendy-Mohapi-CV.pdf",
  },
  {
    title: "Advanced Diploma Certificate",
    description: "Central University of Technology",
    icon: FaGraduationCap,
    view: "/documents/Advanced-Diploma.pdf",
    download: "/documents/Advanced-Diploma.pdf",
  },
  {
    title: "Diploma Certificate",
    description: "Central University of Technology",
    icon: FaGraduationCap,
    view: "/documents/Diploma.pdf",
    download: "/documents/Diploma.pdf",
  },
  {
    title: "Academic Transcript",
    description: "Official Academic Record",
    icon: FaFilePdf,
    view: "/documents/Transcript.pdf",
    download: "/documents/Transcript.pdf",
  },
];

function Documents() {
  return (
    <section id="documents" className="py-24">
      <Container>
        <SectionTitle
          title="Documents"
          subtitle="Important documents that recruiters can view or download."
        />

        <div className="grid gap-6">
          {documents.map((doc) => {
            const Icon = doc.icon;

            return (
              <motion.div
                key={doc.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-slate-700 bg-slate-900/60 p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                  <div className="flex gap-4 items-start">

                    <div className="w-14 h-14 rounded-2xl bg-sky-500/10 flex items-center justify-center">
                      <Icon className="text-sky-400 text-2xl" />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold">
                        {doc.title}
                      </h3>

                      <p className="text-slate-400 mt-2">
                        {doc.description}
                      </p>
                    </div>

                  </div>

                  <div className="flex gap-3">

                    <a
                      href={doc.view}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-5 py-3 hover:border-sky-400 transition"
                    >
                      <FaEye />
                      View
                    </a>

                    <a
                      href={doc.download}
                      download
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-slate-950 font-semibold hover:bg-sky-400 transition"
                    >
                      <FaDownload />
                      Download
                    </a>

                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Documents;