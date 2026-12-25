import { Link } from "react-router-dom";
import aboutImg from "../../assets/about-img.jpg";

export default function About() {
  return (
    <main>
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-6 pt-6">
        <ol className="inline-flex items-center space-x-1 md:space-x-3 text-xs text-slate-500">
          <li>
            <Link to="/" className="hover:text-indigo-600">
              Home
            </Link>
          </li>
          <li aria-hidden="true">
            <span>/</span>
          </li>
          <li aria-current="page" className="text-indigo-600 font-semibold">
            About Us
          </li>
        </ol>
      </nav>

      <section aria-labelledby="about-title" className="max-w-7xl mx-auto px-6 py-12 text-center">
        <span className="bg-indigo-100 text-indigo-700 text-xs font-bold uppercase px-3 py-1 rounded-full">
          Our Story &amp; Purpose
        </span>
        <h1 id="about-title" className="text-4xl md:text-5xl font-black text-slate-900 mt-4 mb-4">
          Empowering Better Learning Habits
        </h1>
        <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          This website is a class project built with React, Vite, React Router and Firebase, designed to remove friction from day-to-day academic organization.
        </p>
      </section>

      <section aria-labelledby="mission-title" className="max-w-7xl mx-auto px-6 py-8">
        <article className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 id="mission-title" className="text-3xl font-extrabold text-slate-900 mb-4">
              Simplifying Academic Organization
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Between lecture notes, coding lab assignments, quizzes, and project deadlines, modern university life requires high-velocity coordination.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              Our platform streamlines these distinct tasks into a unified, zero-bloat dashboard backed by Firebase that keeps your study momentum active.
            </p>
            <ul className="flex flex-wrap gap-2">
              <li className="bg-slate-100 text-slate-700 text-xs px-3 py-1.5 rounded-lg font-medium">
                React + Vite
              </li>
              <li className="bg-slate-100 text-slate-700 text-xs px-3 py-1.5 rounded-lg font-medium">
                Firebase Auth &amp; Firestore
              </li>
              <li className="bg-slate-100 text-slate-700 text-xs px-3 py-1.5 rounded-lg font-medium">
                Tailwind CSS
              </li>
            </ul>
          </div>

          <figure>
            <img
              src={aboutImg}
              alt="Students studying and organizing their academic work"
              className="w-full h-auto rounded-2xl object-cover shadow-lg"
            />
            <figcaption className="sr-only">Students organizing their academic work</figcaption>
          </figure>
        </article>
      </section>

      <section aria-label="Platform metrics" className="max-w-7xl mx-auto px-6 py-12">
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <li className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <p className="text-3xl font-extrabold text-indigo-600">6</p>
            <p className="text-xs text-slate-500 mt-1 uppercase font-semibold">Core Routes</p>
          </li>
          <li className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <p className="text-3xl font-extrabold text-indigo-600">100%</p>
            <p className="text-xs text-slate-500 mt-1 uppercase font-semibold">Responsive Code</p>
          </li>
          <li className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <p className="text-3xl font-extrabold text-indigo-600">24/7</p>
            <p className="text-xs text-slate-500 mt-1 uppercase font-semibold">Cloud Sync</p>
          </li>
          <li className="bg-white p-6 rounded-2xl border border-slate-200 text-center">
            <p className="text-3xl font-extrabold text-indigo-600">CRUD</p>
            <p className="text-xs text-slate-500 mt-1 uppercase font-semibold">Task Manager</p>
          </li>
        </ul>
      </section>

      <section aria-labelledby="pillars-title" className="max-w-7xl mx-auto px-6 py-12">
        <h2 id="pillars-title" className="text-2xl font-bold text-center text-slate-900 mb-8">
          Our Guiding Pillars
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <article className="bg-white border border-slate-200 rounded-2xl p-6">
            <div aria-hidden="true" className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold mb-4">
              01
            </div>
            <h3 className="font-bold text-lg mb-2 text-slate-900">Simplicity First</h3>
            <p className="text-sm text-slate-600">
              We resist bloated feature sets. Everything is calibrated for immediate student use.
            </p>
          </article>
          <article className="bg-white border border-slate-200 rounded-2xl p-6">
            <div aria-hidden="true" className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold mb-4">
              02
            </div>
            <h3 className="font-bold text-lg mb-2 text-slate-900">Academic Accountability</h3>
            <p className="text-sm text-slate-600">
              Real visual tracking of syllabus requirements promotes steady daily progress.
            </p>
          </article>
          <article className="bg-white border border-slate-200 rounded-2xl p-6">
            <div aria-hidden="true" className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center font-bold mb-4">
              03
            </div>
            <h3 className="font-bold text-lg mb-2 text-slate-900">Accessible to All</h3>
            <p className="text-sm text-slate-600">
              Lightweight design that loads seamlessly on mobile devices or lower-bandwidth connections.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="milestones-title" className="max-w-4xl mx-auto px-6 py-12">
        <h2 id="milestones-title" className="text-2xl font-bold text-center text-slate-900 mb-8">
          Semester Milestones
        </h2>
        <ol className="border-l-2 border-indigo-200 pl-6 space-y-6">
          <li className="relative">
            <span aria-hidden="true" className="w-3 h-3 bg-indigo-600 rounded-full absolute -left-[31px] top-1"></span>
            <article>
              <h3 className="font-bold text-slate-900">Phase 1: Foundation &amp; UI Architecture</h3>
              <p className="text-xs text-slate-500">Assignment 01 Implementation</p>
              <p className="text-sm text-slate-600 mt-1">
                Multi-page website design using semantic HTML5 and Tailwind CSS component systems.
              </p>
            </article>
          </li>
          <li className="relative">
            <span aria-hidden="true" className="w-3 h-3 bg-indigo-400 rounded-full absolute -left-[31px] top-1"></span>
            <article>
              <h3 className="font-bold text-slate-900">Phase 2: React, Routing &amp; Firebase</h3>
              <p className="text-xs text-slate-500">Full-Stack Class Project</p>
              <p className="text-sm text-slate-600 mt-1">
                Integration of React Router, protected routes, Firebase Authentication, and Firestore task CRUD.
              </p>
            </article>
          </li>
        </ol>
      </section>

      <section aria-labelledby="cta-title" className="bg-indigo-600 text-white py-12 text-center mt-12">
        <h2 id="cta-title" className="text-2xl font-bold mb-2">
          Ready to improve your academic productivity?
        </h2>
        <p className="text-indigo-100 text-sm mb-6">
          Open your dashboard or get in touch with our team for questions.
        </p>
        <Link
          to="/dashboard"
          className="inline-block bg-white text-indigo-700 font-bold px-6 py-2.5 rounded-lg hover:bg-indigo-50 transition text-sm"
        >
          Go to Dashboard
        </Link>
      </section>
    </main>
  );
}
