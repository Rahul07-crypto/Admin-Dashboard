import { useState } from "react";
import { Menu, Bell, Search, Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function Navbar({ setSidebarOpen }) {
  const { dark, toggleTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header
      className="
        bg-white dark:bg-gray-800
        border-b border-gray-300 dark:border-gray-700
        transition-colors duration-300
        px-6 py-4
        flex justify-between items-center
      "
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">
        {/* Mobile menu */}
        <button
          className="md:hidden"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={22} />
        </button>

        <h2 className="font-semibold text-lg">
          Dashboard
        </h2>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-5">

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="hover:scale-110 transition"
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Search Icon */}
        <Search className="cursor-pointer hover:scale-110 transition" />

        {/* Notifications */}
        <div className="relative">
          <Bell
            size={20}
            className="cursor-pointer hover:scale-110 transition"
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
          />

          {showNotifications && (
            <div
              className="
                absolute right-0 mt-3 w-56
                bg-white dark:bg-gray-800
                border border-gray-200 dark:border-gray-700
                rounded-xl shadow-lg
                p-4 text-sm space-y-2 z-50
              "
            >
              <p>✅ New order received</p>
              <p>👤 New user registered</p>
              <p>💳 Payment completed</p>
            </div>
          )}
        </div>

        {/* Avatar */}
        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className="
            w-9 h-9 rounded-full
            border border-gray-300 dark:border-gray-600
          "
        />
      </div>
    </header>
  );
}