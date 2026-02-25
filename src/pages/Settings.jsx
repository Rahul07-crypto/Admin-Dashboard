import { motion } from "framer-motion";

export default function Settings() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="max-w-7xl mx-auto px-4"
    >
      <h1 className="text-2xl font-bold mb-4">
        Settings ⚙️
      </h1>

      <p className="text-gray-500 dark:text-gray-400">
        This is the settings page of your admin dashboard.
      </p>
    </motion.div>
  );
}