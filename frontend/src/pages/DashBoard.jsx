import { ArrowRight, BookOpen, Bot, Building2, Mail, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'

function DashBoard({ user }) {
  const quickLinks = [
    { to: '/students', label: 'Student profile', description: 'View your student information.', icon: UsersRound },
    { to: '/ai', label: 'AI study assistant', description: 'Get help with a study question.', icon: Bot },
    { to: '/settings', label: 'Workspace settings', description: 'Review your Campusly workspace.', icon: BookOpen },
  ]

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-700 px-6 py-8 text-white shadow-lg shadow-teal-900/10 sm:px-9 sm:py-10">
        <p className="text-sm font-semibold text-teal-100">Your Campusly workspace</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
          Welcome, {user.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-teal-50/90 sm:text-base">
          Your student management workspace is ready. Jump back into your profile, explore your workspace, or ask the AI assistant for study help.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Mail className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Account email</p>
              <p className="truncate text-sm font-semibold text-slate-900">{user.email}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Building2 className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Department</p>
              <p className="text-sm font-semibold text-slate-900">{user.department}</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Quick links</h2>
          <p className="mt-1 text-sm text-slate-500">Pick up where you left off.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {quickLinks.map(({ to, label, description, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition group-hover:bg-teal-50 group-hover:text-teal-700">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">{label}</h3>
              <p className="mt-1 min-h-10 text-sm leading-5 text-slate-500">{description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal-800">
                Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default DashBoard
