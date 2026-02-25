import { motion } from "framer-motion";

export default function Card({ children }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        rounded-2xl
        p-6
        shadow-md
        hover:shadow-xl
        transition-colors
      "
    >
      {children}
    </motion.div>
  );
}