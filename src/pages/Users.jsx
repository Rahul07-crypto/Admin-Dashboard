import { motion } from "framer-motion";

export default function Users() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-xl font-semibold"
    >
      Users Page 👥
    </motion.div>
  );
}