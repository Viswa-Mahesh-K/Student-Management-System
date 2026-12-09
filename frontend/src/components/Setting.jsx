import { Bell, ShieldCheck, Sparkles, UserRound } from "lucide-react";

const Setting = () => {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <p className="mb-1 text-sm font-medium text-teal-700">Your workspace</p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Settings</h1>
        <p className="mt-2 text-sm text-slate-500">A few details about your Campusly experience.</p>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
          <h2 className="font-semibold text-slate-900">Preferences</h2>
          <p className="mt-1 text-sm text-slate-500">Your workspace is set up for a focused study experience.</p>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { icon: UserRound, label: "Student workspace", detail: "Manage your profile and student directory." },
            { icon: Bell, label: "Notifications", detail: "Updates will appear here when available." },
            { icon: Sparkles, label: "AI Assistant", detail: "AI answers are powered by Gemini when configured." },
            { icon: ShieldCheck, label: "Privacy", detail: "Your account and information are handled securely." },
          ].map(({ icon: Icon, label, detail }) => (
            <div key={label} className="flex items-center gap-4 px-5 py-4 sm:px-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-medium text-slate-900">{label}</p>
                <p className="mt-0.5 text-sm text-slate-500">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Setting;
