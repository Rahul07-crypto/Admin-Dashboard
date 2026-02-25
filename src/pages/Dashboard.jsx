import { motion } from "framer-motion";
import StarSection from "../components/dashboard/StarSection";
import ChartSection from "../components/dashboard/ChartSection";
import ActivityTable from "../components/dashboard/ActivityTable";
import RecentActivity from "../components/dashboard/RecentActivity";

export default function Dashboard() {
  return (
    <motion.div
      className="max-w-7xl mx-auto px-4 space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Welcome back 👋</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Here’s what’s happening with your business today.
        </p>
      </div>

      <StarSection />

      <ChartSection />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityTable />
        </div>

        <RecentActivity />
      </div>
    </motion.div>
  );
}