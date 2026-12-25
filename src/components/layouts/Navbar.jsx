import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../config/firebase";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // keep track of who is logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      navigate("/login");
    } catch (err) {
      console.log(err);
    }
  };

  const navLinkClass = (path) =>
    location.pathname === path
      ? "text-indigo-600 font-semibold border-b-2 border-indigo-600 pb-1"
      : "text-slate-600 hover:text-indigo-600 transition";

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <aside className="bg-indigo-900 text-indigo-100 text-xs sm:text-sm py-2 px-4 text-center font-medium flex items-center justify-center gap-2">
        <span className="bg-indigo-500 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">
          New
        </span>
        <span>Semester Study Planner 2.0 is live! Explore organized smart schedules today.</span>
      </aside>

      <header className="sticky top-0 z-50">
        <nav aria-label="Main navigation" className="bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-2 text-2xl font-black text-indigo-600 tracking-tight"
            >
              <span aria-hidden="true" className="p-2 bg-indigo-50 rounded-xl text-indigo-600 text-xl">
                📚
              </span>
              <span>StudyHub</span>
            </Link>

            <ul className="hidden md:flex items-center gap-6 font-medium text-sm">
              <li>
                <Link
                  to="/"
                  aria-current={location.pathname === "/" ? "page" : undefined}
                  className={navLinkClass("/")}
                >
                  Home
                </Link>
              </li>
              {user ? (
                <>
                  <li>
                    <Link
                      to="/about"
                      aria-current={location.pathname === "/about" ? "page" : undefined}
                      className={navLinkClass("/about")}
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      aria-current={location.pathname === "/contact" ? "page" : undefined}
                      className={navLinkClass("/contact")}
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/dashboard"
                      aria-current={location.pathname === "/dashboard" ? "page" : undefined}
                      className={navLinkClass("/dashboard")}
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full">
                    Hi, {user.displayName || user.email}
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition shadow-sm font-semibold cursor-pointer"
                    >
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      to="/login"
                      aria-current={location.pathname === "/login" ? "page" : undefined}
                      className={navLinkClass("/login")}
                    >
                      Log In
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/signup"
                      className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition shadow-sm font-semibold"
                    >
                      Sign Up Free
                    </Link>
                  </li>
                </>
              )}
            </ul>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden bg-white border-t border-slate-200">
              <ul className="flex flex-col gap-3 px-6 py-4 text-sm font-medium">
                <li>
                  <Link to="/" onClick={closeMenu} className={navLinkClass("/")}>
                    Home
                  </Link>
                </li>
                {user ? (
                  <>
                    <li>
                      <Link to="/about" onClick={closeMenu} className={navLinkClass("/about")}>
                        About
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact" onClick={closeMenu} className={navLinkClass("/contact")}>
                        Contact
                      </Link>
                    </li>
                    <li>
                      <Link to="/dashboard" onClick={closeMenu} className={navLinkClass("/dashboard")}>
                        Dashboard
                      </Link>
                    </li>
                    <li className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1.5 rounded-full w-fit">
                      Hi, {user.displayName || user.email}
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full text-center bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition shadow-sm font-semibold cursor-pointer"
                      >
                        Logout
                      </button>
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      <Link to="/login" onClick={closeMenu} className={navLinkClass("/login")}>
                        Log In
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/signup"
                        onClick={closeMenu}
                        className="block text-center bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition shadow-sm font-semibold"
                      >
                        Sign Up Free
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
