import { motion } from "framer-motion";

function Card({ children }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
        bg-slate-900/70
        border
        border-slate-700
        rounded-3xl
        p-8
        shadow-xl
        backdrop-blur-sm
      "
    >
      {children}
    </motion.div>
  );
}

export default Card;