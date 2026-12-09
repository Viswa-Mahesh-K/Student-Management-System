import { useState } from "react";
import { loginStudent } from "../services/StudentApi";
import {
  ArrowRight,
  LockKeyhole,
  Mail,
  Sparkles,
} from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginStudent({
        email: email,
        password: password,
      });

      alert(response.message);
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[650px] rounded-3xl border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-10 sm:py-10">

      <div>

        {/* Heading */}

        <div className="mb-8">

          <div className="mb-4 flex items-center gap-3 text-base font-semibold text-teal-800">
            <Sparkles className="h-6 w-6" />
            <span>Welcome back</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Student Login
          </h1>

          <p className="mt-3 text-sm text-slate-500 sm:text-base">
            Enter your details to access your account.
          </p>

        </div>

        {/* Login Form */}

        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}

          <div>

            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Email address
            </label>

            <div className="relative">

              <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-700" />

              <input
                type="email"
                id="email"
                placeholder="you@school.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-teal-300 focus:border-teal-600 focus:bg-white focus:ring-3 focus:ring-teal-100"
              />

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

              <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-teal-700" />

              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-teal-300 focus:border-teal-600 focus:bg-white focus:ring-3 focus:ring-teal-100"
              />

            </div>

          </div>

          {/* Login Button */}

          <button
            type="submit"
            className="group mt-2 flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-teal-700 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-100"
          >
            Login

            <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </button>

        </form>

      </div>

    </div>
  );
}

export default Login;