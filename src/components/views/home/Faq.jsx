export default function Faq() {
  return (
    <section aria-labelledby="home-faq-title" className="bg-white border-b border-slate-200 py-16">
      <div className="max-w-4xl mx-auto px-6">
        <header className="text-center mb-8">
          <span className="text-indigo-600 text-xs font-bold uppercase tracking-wider bg-indigo-50 px-3 py-1 rounded-full">
            Quick Answers
          </span>
          <h2 id="home-faq-title" className="text-2xl md:text-3xl font-extrabold text-slate-900 mt-3">
            Frequently Asked Questions
          </h2>
        </header>
        <div className="space-y-4">
          <article className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <h3 className="font-bold text-slate-900 text-sm">What is this app?</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              A practice project for React routing and Firebase, styled with the StudyHub academic workspace interface.
            </p>
          </article>
          <article className="bg-slate-50 border border-slate-200 rounded-xl p-5">
            <h3 className="font-bold text-slate-900 text-sm">Do I need an account?</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Yes, sign up to use the dashboard and manage your personal tasks securely with Firebase.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
