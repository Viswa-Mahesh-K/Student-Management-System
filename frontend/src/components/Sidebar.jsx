import { NavLink } from "react-router-dom";
import { Bot, LayoutDashboard, Settings2, UsersRound, UserPlus, LogIn } from "lucide-react";

const links = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/students", label: "Students", icon: UsersRound },
  { to: "/ai", label: "AI Assistant", icon: Bot },
  { to: "/settings", label: "Settings", icon: Settings2 },
];

const accountLinks = [
  { to: "/register", label: "Create account", icon: UserPlus },
  { to: "/login", label: "Sign in", icon: LogIn },
];

const linkStyle = ({ isActive }) =>
  `flex items-center gap-3 rounded px-3 py-2 text-sm ${
    isActive
      ? "bg-slate-800 text-white"
      : "text-slate-600 hover:bg-slate-100"
  }`;

function Sidebar() {
  return (
    <aside className="w-full shrink-0 border-b border-slate-200 bg-white px-3 py-3 lg:w-60 lg:border-b-0 lg:border-r lg:px-4 lg:py-5">
      <nav aria-label="Main navigation">
        <p className="mb-3 hidden px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 lg:block">
          Workspace
        </p>
        <div className="flex gap-2 overflow-x-auto lg:flex-col">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkStyle}>
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span className="whitespace-nowrap">{label}</span>
            </NavLink>
          ))}
        </div>

        <div className="my-5 hidden border-t border-slate-100 lg:block" />
        <p className="mb-3 mt-6 hidden px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400 lg:block">
          Account
        </p>
        <div className="mt-2 flex gap-2 overflow-x-auto lg:mt-0 lg:flex-col">
          {accountLinks.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkStyle}>
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        <div className="mt-8 hidden rounded-2xl bg-teal-50 p-4 lg:block">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm">
            <Bot className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-slate-900">Meet your AI assistant</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Get a hand with study questions whenever you need it.
          </p>
          <NavLink to="/ai" className="mt-3 inline-flex text-xs font-semibold text-teal-800 hover:text-teal-950">
            Ask a question <span aria-hidden="true" className="ml-1">→</span>
          </NavLink>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
