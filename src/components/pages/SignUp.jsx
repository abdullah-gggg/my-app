import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../config/firebase";

export default function SignUp() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // if the user is already logged in, send them to the home page
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      await updateProfile(res.user, { displayName: formData.name });
      alert("Account created!");
      navigate("/");
    } catch (err) {
      console.log(err);
      setError(err.message);
    }
  };

  return (
    <main className="flex-1 flex flex-col">
      <nav aria-label="Breadcrumb" className="max-w-lg mx-auto w-full px-6 pt-6">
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
            Sign Up
          </li>
        </ol>
      </nav>

      <section aria-labelledby="signup-title" className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-lg">
          <aside className="mb-6 p-4 bg-indigo-50 border border-indigo-200 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="text-2xl">
                🎓
              </span>
              <div>
                <p className="text-xs font-bold uppercase text-indigo-700">Account Type</p>
                <p className="text-sm font-extrabold text-slate-900">Standard Student Free Plan</p>
              </div>
            </div>
            <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              Active
            </span>
          </aside>

          <article className="bg-white border border-slate-200 rounded-3xl shadow-xl p-8 sm:p-10">
            <header className="text-center mb-6">
              <h1 id="signup-title" className="text-2xl font-black text-slate-900 tracking-tight">
                Create Student Account
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Fill in the fields below to start your academic profile.
              </p>
            </header>

            <form onSubmit={handleSubmit}>
              <fieldset className="space-y-4">
                <legend className="sr-only">Student registration details</legend>

                <div>
                  <label htmlFor="reg-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    id="reg-name"
                    name="name"
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label htmlFor="reg-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    id="reg-email"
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
                  <label htmlFor="reg-pass" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Password *
                  </label>
                  <input
                    id="reg-pass"
                    name="password"
                    type="password"
                    placeholder="Password (min 6 characters)"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                  />
                </div>

                <button
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm cursor-pointer"
                  type="submit"
                >
                  Sign Up →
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
                Already have an account?{" "}
                <Link to="/login" className="text-indigo-600 font-bold hover:underline">
                  Log In
                </Link>
              </p>
            </footer>
          </article>

          <ul className="flex justify-center items-center gap-4 mt-6 text-xs text-slate-400">
            <li>
              <span aria-hidden="true">✓</span> No credit card required
            </li>
            <li aria-hidden="true">•</li>
            <li>
              <span aria-hidden="true">✓</span> Instant activation
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
