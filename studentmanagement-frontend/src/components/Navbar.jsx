
import { GraduationCap, UserCircle, Menu } from "lucide-react";

function Navbar({ onMenuClick }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">

      <div className="flex items-center gap-3">

        {/* Hamburger - Mobile Only */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <div className="flex items-center gap-2">
          <GraduationCap className="text-indigo-600" size={24} />

          <h2 className="font-semibold text-gray-800 text-sm sm:text-base">
            Student Management
          </h2>
        </div>

      </div>

      {/* Admin Profile */}
      <div className="flex items-center gap-2 text-gray-600">
        <UserCircle size={25} />
        <span className="hidden sm:inline text-sm font-medium">
          Admin
        </span>
      </div>

    </header>
  );
}

export default Navbar;
