import { Link } from "react-router-dom";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
    e.target.reset();
  };

  return (
    <main>
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-6 pt-6">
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
            Contact
          </li>
        </ol>
      </nav>

      <header className="max-w-7xl mx-auto px-6 py-10 text-center">
        <span className="bg-indigo-100 text-indigo-700 text-xs font-bold uppercase px-3 py-1 rounded-full">
          Help &amp; Inquiries
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mt-3 mb-2">
          Get In Touch With StudyHub
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto text-sm md:text-base">
          We&apos;re here to assist with feature requests, troubleshooting, or academic inquiries.
        </p>
      </header>

      <section aria-label="Contact information and message form" className="max-w-7xl mx-auto px-6 py-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <article className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <div aria-hidden="true" className="p-3 bg-indigo-50 text-indigo-600 rounded-xl text-xl">
                📧
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Email Academic Support</h2>
                <p className="text-sm text-slate-500">Direct response for account and access issues.</p>
                <address className="not-italic mt-2">
                  <a
                    href="mailto:support@studyhub.edu.pk"
                    className="text-sm font-semibold text-indigo-600 hover:underline"
                  >
                    support@studyhub.edu.pk
                  </a>
                </address>
              </div>
            </article>

            <article className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4">
              <div aria-hidden="true" className="p-3 bg-emerald-50 text-emerald-600 rounded-xl text-xl">
                📍
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Department Location</h2>
                <p className="text-sm text-slate-500">Computer Science &amp; Information Technology Lab</p>
                <address className="not-italic text-sm font-semibold text-slate-800 mt-2">
                  Lahore, Punjab, Pakistan
                </address>
              </div>
            </article>

            <aside role="note" className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-xl">
              <div className="flex items-center gap-2">
                <strong className="text-amber-700 font-bold text-sm">Notice:</strong>
                <span className="text-xs text-amber-800">
                  Final examination queries are expedited within 2 hours.
                </span>
              </div>
            </aside>

            <section aria-labelledby="hours-title" className="bg-white border border-slate-200 rounded-2xl p-6">
              <h2 id="hours-title" className="font-bold text-sm uppercase text-slate-500 mb-3">
                Support Hours
              </h2>
              <dl>
                <div className="flex justify-between text-sm py-1 border-b border-slate-100">
                  <dt className="text-slate-600">Monday - Friday</dt>
                  <dd className="font-semibold text-slate-900">8:00 AM - 5:00 PM PKT</dd>
                </div>
                <div className="flex justify-between text-sm py-1 pt-2">
                  <dt className="text-slate-600">Weekend Coverage</dt>
                  <dd className="font-semibold text-slate-900">Email Only</dd>
                </div>
              </dl>
            </section>
          </div>

          <article className="bg-white border border-slate-200 rounded-3xl p-8 md:p-10 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Send a Message</h2>
            <p className="text-xs text-slate-500 mb-6">
              Typical inquiry response time is within 24 hours on academic business days.
            </p>

            <form onSubmit={handleSubmit}>
              <fieldset className="space-y-5">
                <legend className="sr-only">Contact form</legend>

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    required
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="Your email"
                    required
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    placeholder="Your message"
                    rows={4}
                    required
                    className="w-full border border-slate-300 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none transition"
                  />
                </div>

                <button
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3.5 rounded-xl shadow-md transition text-sm flex items-center justify-center gap-2 cursor-pointer"
                  type="submit"
                >
                  <span>Send</span>
                  <span aria-hidden="true">→</span>
                </button>
              </fieldset>
            </form>
          </article>
        </div>
      </section>

      <section aria-labelledby="contact-faq-title" className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 id="contact-faq-title" className="text-2xl font-bold text-center text-slate-900 mb-8">
            Frequently Answered Questions
          </h2>
          <div className="space-y-4">
            <article className="border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-slate-900 text-sm">How quickly does support respond?</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Typical inquiry response time is within 24 hours on academic business days.
              </p>
            </article>
            <article className="border border-slate-200 rounded-xl p-5">
              <h3 className="font-bold text-slate-900 text-sm">Is StudyHub free for registered students?</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Yes, all basic assignment tracking and task management features are 100% open for students.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
