import { useState } from "react";
import { registerStudent } from "../services/StudentApi";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  LockKeyhole,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    age: "",
    password: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    if (status.message) {
      setStatus({ type: "", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      await registerStudent(form);
      navigate("/login", {
        replace: true,
        state: {
          email: form.email,
          message: "Your account is ready. Sign in to continue to your dashboard.",
        },
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.response?.data?.message ||
          "Failed to register student.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle =
    "h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-teal-300 focus:border-teal-600 focus:bg-white focus:ring-3 focus:ring-teal-100";

  const iconStyle =
    "pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-700";

  return (
    <div className="mx-auto w-full max-w-[650px] rounded-3xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">

      <div>

        {/* Heading */}

        <div className="mb-8">

          <div className="mb-4 flex items-center gap-3 text-base font-semibold text-teal-800">
            <Sparkles className="h-6 w-6" />
            <span>Welcome to the community</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Create your account
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Add your details below to get started.
          </p>

        </div>

        {/* Registration Form */}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Full Name */}

          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Full name
            </label>

            <div className="relative">
              <UserRound className={iconStyle} />

              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                placeholder="e.g. Alex Morgan"
                value={form.name}
                onChange={handleChange}
                required
                className={inputStyle}
              />
            </div>
          </div>

          {/* Email */}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email address
            </label>

            <div className="relative">
              <Mail className={iconStyle} />

              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                placeholder="you@school.edu"
                value={form.email}
                onChange={handleChange}
                required
                className={inputStyle}
              />
            </div>
          </div>

          {/* Department and Age */}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

            <div>
              <label
                htmlFor="department"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Department
              </label>

              <div className="relative">
                <Building2 className={iconStyle} />

                <input
                  type="text"
                  id="department"
                  name="department"
                  placeholder="e.g. Design"
                  value={form.department}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="age"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Age
              </label>

              <div className="relative">
                <CalendarDays className={iconStyle} />

                <input
                  type="number"
                  id="age"
                  name="age"
                  placeholder="Your age"
                  min="18"
                  max="50"
                  value={form.age}
                  onChange={handleChange}
                  required
                  className={inputStyle}
                />
              </div>
            </div>

          </div>

          {/* Password */}

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Password
            </label>

            <div className="relative">
              <LockKeyhole className={iconStyle} />

              <input
                type="password"
                id="password"
                name="password"
                autoComplete="new-password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                minLength="6"
                required
                className={inputStyle}
              />
            </div>
          </div>

          {/* Register Button */}

          <button
            type="submit"
            disabled={isSubmitting}
            className="group mt-2 flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-teal-700 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Creating account..." : "Create account"}

            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </button>

          {/* Success / Error Message */}

          {status.message && (
            <p
              role="alert"
              className={`rounded-xl p-4 text-center text-sm ${
                status.type === "success"
                  ? "bg-teal-50 text-teal-800"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {status.message}
            </p>
          )}

        </form>

        {/* Footer */}

        <p className="mt-7 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-teal-800 hover:text-teal-950">
            Sign in
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;