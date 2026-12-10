import { Link } from "react-router-dom";
import { GraduationCap, LogIn, UserPlus } from "lucide-react";

function Navbar({ user }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to={user ? "/dashboard" : "/login"} className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded bg-slate-800 text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span>
            <span className="block text-base font-semibold text-slate-900">Student Management</span>
          </span>
        </Link>
        {user ? (
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-slate-900">{user.name}</p>
            <p className="text-xs capitalize text-slate-500">{user.role} account</p>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/login" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
              <LogIn className="h-4 w-4" />
              Sign in
            </Link>
            <Link to="/register" className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-800">
              <UserPlus className="h-4 w-4" />
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
