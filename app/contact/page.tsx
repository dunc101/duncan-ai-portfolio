"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="mx-auto max-w-2xl px-6 py-20">
      <p className="text-blue-500 font-medium text-sm mb-4 tracking-wide uppercase text-center">
        Contact
      </p>
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Let&apos;s talk.
      </h1>
      <p className="text-neutral-400 text-center mb-12">
        Tell us about your business and we&apos;ll get back to you within 24
        hours with next steps.
      </p>

      {submitted ? (
        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-12 text-center">
          <div className="text-4xl mb-4">✓</div>
          <h2 className="text-2xl font-bold mb-2">Message sent.</h2>
          <p className="text-neutral-400">
            We&apos;ll be in touch within 24 hours.
          </p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                required
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="John Smith"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="john@company.com"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Company</label>
            <input
              type="text"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Acme Corp"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              What are you looking for?
            </label>
            <select className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors">
              <option>AI Assessment</option>
              <option>AI Implementation</option>
              <option>Ongoing Advisory</option>
              <option>Enterprise Transformation</option>
              <option>Not sure yet</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Tell us about your business
            </label>
            <textarea
              rows={4}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
              placeholder="What does your business do? What processes are manual or time-consuming? What would you automate if you could?"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-lg transition-colors"
          >
            Send Message
          </button>
        </form>
      )}
    </section>
  );
}
