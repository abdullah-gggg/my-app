import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-black text-indigo-600 tracking-tight">
              StudyHub
            </Link>
            <p className="text-sm text-slate-500 mt-2 max-w-sm">
              Dedicated academic workspace designed for computer science and engineering students.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-indigo-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-indigo-600">
                  About Platform
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-indigo-600">
                  Tasks Dashboard
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-indigo-600">
                  Contact &amp; Support
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Footer account links">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
              Account
            </h2>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/login" className="hover:text-indigo-600">
                  Student Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-indigo-600">
                  Create Account
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-slate-200 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-2">
          <p>
            <small>© 2026 StudyHub Platform. Built for Web Technologies Lab.</small>
          </p>
          <p>
            <small>Built with React, React Router, Firebase &amp; Tailwind CSS</small>
          </p>
        </div>
      </div>
    </footer>
  );
}
