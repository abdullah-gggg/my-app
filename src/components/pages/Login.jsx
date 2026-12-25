import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../config/firebase";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // the page the user originally wanted (set by ProtectedRoute), or home
  const from = location.state?.from || "/";

  // if the user is already logged in, send them on
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        navigate(from, { replace: true });
      }
    });
    return () => unsubscribe();
  }, [navigate, from]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      navigate(from, { replace: true });
    } catch (err) {
      console.log(err);
      setError("Invalid email or password");
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      alert("Reset password link sent");
      setResetEmail("");
      setShowReset(false);
    } catch (err) {
      console.log(err);
      if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else if (err.code === "auth/user-not-found") {
        alert("Reset password link sent");
        setResetEmail("");
        setShowReset(false);
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  const switchMode = (reset) => {
    setShowReset(reset);
    setError("");
  };

  // reset password form
  if (showReset) {
    return (
      <main className="flex-1 flex flex-col">
        <nav aria-label="Breadcrumb" className="max-w-md mx-auto w-full px-6 pt-6">
          <ol className="inline-flex items-center space-x-2 text-xs text-slate-500">
            <li>
              <Link to="/" className="hover:text-indigo-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <span>/</span>
            </li>
            <li aria-current="page" className="text-indigo-600 font-semibold">
              Reset Password
            </li>
          </ol>
        </nav>

        <section aria-labelledby="reset-title" className="flex-1 flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-md">
            <aside role="status" className="mb-6 p-3 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center gap-2 text-xs text-indigo-800">
              <span aria-hidden="true">🔑</span>
              <span>Enter your account email to receive a password reset link.</span>
            </aside>

            <article className="bg-white border border-slate-200 rounded-3xl shadow-xl p-8 sm:p-10">
              <header className="text-center mb-8">
                <h1 id="reset-title" className="text-2xl font-black text-slate-900 tracking-tight">
                  Reset Password
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  We&apos;ll send instructions straight to your inbox.
                </p>
              </header>

              <form onSubmit={handleReset}>
                <fieldset className="space-y-4">
                  <legend className="sr-only">Password reset email</legend>

                  <div>
                    <label htmlFor="reset-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Account Email
                    </label>
                    <input
                      id="reset-email"
                      type="email"
                      placeholder="Your account email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      required
                      className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                    />
                  </div>

                  <button
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition text-sm cursor-pointer"
                    type="submit"
                  >
                    Send Reset Link
                  </button>

                  {error && (
                    <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2 text-center">
                      {error}
                    </p>
                  )}
                </fieldset>
              </form>

              <footer className="text-center text-xs text-slate-600 mt-6">
                <p>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      switchMode(false);
                    }}
                    className="text-indigo-600 font-bold hover:underline"
                  >
                    Back to Log In
                  </a>
                </p>
              </footer>
            </article>
          </div>
        </section>
      </main>
    );
  }

  // login form
  return (
    <main className="flex-1 flex flex-col">
      <nav aria-label="Breadcrumb" className="max-w-md mx-auto w-full px-6 pt-6">
        <ol className="inline-flex items-center space-x-2 text-xs text-slate-500">
          <li>
            <Link to="/" className="hover:text-indigo-600">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <span>/</span>
          </li>
          <li aria-current="page" className="text-indigo-600 font-semibold">
            Log In
          </li>
        </ol>
      </nav>

      <section aria-labelledby="signin-title" className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <aside role="status" className="mb-6 p-3 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center gap-2 text-xs text-indigo-800">
            <span aria-hidden="true">🛡️</span>
            <span>Encrypted Firebase session. Enter credentials to load dashboard.</span>
          </aside>

          {location.state?.from && (
            <aside role="alert" className="mb-6 p-3 bg-red-50 border border-red-200 rounded-xl text-xs font-semibold text-red-700 text-center">
              Please log in to continue.
            </aside>
          )}

          <article className="bg-white border border-slate-200 rounded-3xl shadow-xl p-8 sm:p-10">
            <header className="text-center mb-8">
              <h1 id="signin-title" className="text-2xl font-black text-slate-900 tracking-tight">
                Student Portal Sign In
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Access your courses, notes, and task progress.
              </p>
            </header>

            <form onSubmit={handleLogin}>
              <fieldset className="space-y-4">
                <legend className="sr-only">Sign in with email and password</legend>

                <div>
                  <label htmlFor="signin-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    id="signin-email"
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label htmlFor="signin-pass" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Password
                    </label>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        switchMode(true);
                      }}
                      className="text-xs text-indigo-600 hover:underline"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <input
                    id="signin-pass"
                    name="password"
                    type="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                  />
                </div>

                <button
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition text-sm cursor-pointer"
                  type="submit"
                >
                  Log In
                </button>

                {error && (
                  <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2 text-center">
                    {error}
                  </p>
                )}
              </fieldset>
            </form>

            <footer className="text-center text-xs text-slate-600 mt-6">
              <p>
                No account?{" "}
                <Link to="/signup" className="text-indigo-600 font-bold hover:underline">
                  Sign Up
                </Link>
              </p>
            </footer>
          </article>

          <div className="text-center mt-6">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
              <span aria-hidden="true">🔒</span> SSL Secure Academic Transmission
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
