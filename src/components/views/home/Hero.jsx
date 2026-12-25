import { Link } from "react-router-dom";
import homeImg from "../../../assets/home.webp";

export default function Hero() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-800 text-white py-20 lg:py-28 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-indigo-100 mb-6">
              <span aria-hidden="true">⚡</span> Smart Academic System
            </span>
            <h1
              id="hero-title"
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6"
            >
              Master Your Semester. <br />
              <span className="text-indigo-200">Study With Focus.</span>
            </h1>
            <p className="text-lg text-indigo-100 leading-relaxed mb-8 max-w-xl">
              Organize your assignments, course notes, and study schedules in one distraction-free unified workspace built specifically for students.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="bg-white text-indigo-700 font-bold px-7 py-3.5 rounded-xl hover:bg-indigo-50 transition shadow-lg hover:shadow-indigo-500/20"
              >
                Get Started Free →
              </Link>
              <Link
                to="/about"
                className="border border-white/30 hover:bg-white/10 font-medium px-6 py-3.5 rounded-xl transition"
              >
                Explore Features
              </Link>
            </div>
          </div>

          <figure className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-2xl">
            <img
              src={homeImg}
              alt="Study schedule and calendar planning"
              className="w-full h-auto rounded-xl object-cover shadow-lg"
            />
            <figcaption className="sr-only">
              Planning a study schedule with a calendar
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-label="Platform statistics" className="border-b border-slate-200 bg-white py-12">
        <ul className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <li>
            <p className="text-4xl font-extrabold text-indigo-600">12,000+</p>
            <p className="text-sm text-slate-500 font-medium mt-1">Active Students</p>
          </li>
          <li>
            <p className="text-4xl font-extrabold text-indigo-600">99.4%</p>
            <p className="text-sm text-slate-500 font-medium mt-1">Assignment Completion</p>
          </li>
          <li>
            <p className="text-4xl font-extrabold text-indigo-600">50+</p>
            <p className="text-sm text-slate-500 font-medium mt-1">University Courses</p>
          </li>
          <li>
            <p className="text-4xl font-extrabold text-indigo-600">4.9 / 5</p>
            <p className="text-sm text-slate-500 font-medium mt-1">Peer Review Rating</p>
          </li>
        </ul>
      </section>
    </>
  );
}
