import { Link } from "react-router-dom";

export default function Featured() {
  return (
    <>
      <section aria-labelledby="features-title" className="py-20 max-w-7xl mx-auto px-6">
        <header className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-indigo-600 text-xs font-bold uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full">
            Core Modules
          </span>
          <h2 id="features-title" className="text-3xl md:text-4xl font-extrabold mt-3 text-slate-900">
            Built to replace 10 disjointed study tools
          </h2>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          <article className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-md transition">
            <div aria-hidden="true" className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center text-2xl mb-5">
              📅
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">Fast &amp; Smooth</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pages change instantly without reloading using React Router and dynamic client-side navigation.
            </p>
          </article>

          <article className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-md transition">
            <div aria-hidden="true" className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-2xl mb-5">
              ✅
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">Secure Access</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in, sign up, and reset passwords securely powered by Firebase Authentication.
            </p>
          </article>

          <article className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-md transition">
            <div aria-hidden="true" className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center text-2xl mb-5">
              📊
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">Simple Task CRUD</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Add, edit, search, and delete your own study tasks synced with Cloud Firestore.
            </p>
          </article>

          <article className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-md transition">
            <div aria-hidden="true" className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center text-2xl mb-5">
              📝
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">Smart Timetable</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Dynamic weekly routines syncing lectures, lab exams, and study blocks automatically.
            </p>
          </article>

          <article className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-md transition">
            <div aria-hidden="true" className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center text-2xl mb-5">
              🎯
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">Deadline Watcher</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Never miss an assignment portal upload deadline with prioritized milestone tracking.
            </p>
          </article>

          <article className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm hover:shadow-md transition">
            <div aria-hidden="true" className="w-12 h-12 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center text-2xl mb-5">
              👥
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">Study Focus</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Keep your semester goals organized in a distraction-free workspace built for students.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="schedule-title" className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 id="schedule-title" className="text-2xl font-bold mb-6 text-slate-900">
            Current Semester Sample Schedule
          </h2>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-sm text-slate-600">
              <caption className="sr-only">
                Sample list of enrolled courses with codes, credit hours and status
              </caption>
              <thead className="bg-slate-50 text-slate-700 font-semibold uppercase text-xs border-b border-slate-200">
                <tr>
                  <th scope="col" className="px-6 py-4">Course Name</th>
                  <th scope="col" className="px-6 py-4">Code</th>
                  <th scope="col" className="px-6 py-4">Credit Hours</th>
                  <th scope="col" className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <th scope="row" className="px-6 py-4 font-medium text-slate-900">Web Technologies</th>
                  <td className="px-6 py-4 font-mono text-xs">CS-301</td>
                  <td className="px-6 py-4">3 (2+1)</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                      Enrolled
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <th scope="row" className="px-6 py-4 font-medium text-slate-900">Theory of Automata</th>
                  <td className="px-6 py-4 font-mono text-xs">CS-304</td>
                  <td className="px-6 py-4">3 (3+0)</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                      Enrolled
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <th scope="row" className="px-6 py-4 font-medium text-slate-900">Advanced Database Systems</th>
                  <td className="px-6 py-4 font-mono text-xs">CS-308</td>
                  <td className="px-6 py-4">3 (2+1)</td>
                  <td className="px-6 py-4">
                    <span className="bg-indigo-100 text-indigo-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                      In Progress
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-label="Student testimonial" className="py-16 max-w-4xl mx-auto px-6 text-center">
        <figure className="bg-gradient-to-tr from-indigo-50 to-purple-50 p-8 md:p-12 rounded-3xl border border-indigo-100">
          <div aria-label="Rated 5 out of 5 stars" className="text-amber-400 text-2xl mb-4">
            ★★★★★
          </div>
          <blockquote className="text-xl md:text-2xl font-medium text-slate-800 italic leading-snug mb-6">
            <p>
              &ldquo;StudyHub completely removed the chaos of tracking assignments across multiple course portals. Our whole project group uses it daily.&rdquo;
            </p>
          </blockquote>
          <figcaption>
            <p className="font-bold text-slate-900">Hamza Tariq</p>
            <p className="text-xs text-slate-500 uppercase tracking-wider">
              CS Student, 3rd Semester
            </p>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="cta-title" className="bg-slate-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 id="cta-title" className="text-3xl md:text-4xl font-extrabold mb-4">
            Start organizing your courses today
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mb-8 text-sm md:text-base">
            No setup fees, no complicated configurations. Just clean, student-centric academic productivity.
          </p>
          <Link
            to="/signup"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg transition"
          >
            Create Free Student Account
          </Link>
        </div>
      </section>
    </>
  );
}
