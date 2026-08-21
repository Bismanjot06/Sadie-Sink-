import { motion } from "framer-motion";

export default function PageShell({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.12 } }}
    >
      {children}
    </motion.div>
  );
}
