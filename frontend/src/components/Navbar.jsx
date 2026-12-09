import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/dashboard" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded bg-slate-800 text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-base font-semibold text-slate-900">Student Management</span>
          </span>
        </Link>

      </div>
    </header>
  );
}

export default Navbar;
