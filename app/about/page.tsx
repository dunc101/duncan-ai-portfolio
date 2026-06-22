export default function About() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20">
      <p className="text-blue-500 font-medium text-sm mb-4 tracking-wide uppercase">
        About
      </p>
      <h1 className="text-4xl md:text-5xl font-bold mb-8">
        We eat our own dogfood.
      </h1>

      <div className="space-y-6 text-neutral-400 leading-relaxed text-lg">
        <p>
          Duncan AI Consulting was built on a simple premise: if you're selling
          AI automation, your own business should run on it.
        </p>
        <p>
          Every tool we use — our CRM, outreach system, proposal generator,
          content pipeline — is something we built with AI. Our website? AI-built. Our
          lead research? AI-powered. Our financial tracking? AI-automated.
        </p>
        <p>
          That means when we come to you, we're not theorizing about what AI
          can do. We're showing you what it already does — for us, every day.
        </p>

        <div className="border-t border-neutral-800 pt-8 mt-8">
          <h2 className="text-2xl font-bold text-white mb-6">What We Believe</h2>
          <ul className="space-y-4">
            {[
              "AI should save you money, not cost you more.",
              "Every business has AI opportunities — most just don't know where to look.",
              "The best AI consulting is showing, not telling.",
              "Start small, prove value, then scale.",
              "Your data stays yours. Always.",
            ].map((belief) => (
              <li key={belief} className="flex items-start gap-3">
                <span className="text-blue-500 mt-1">→</span>
                <span>{belief}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-neutral-800 pt-8 mt-8">
          <h2 className="text-2xl font-bold text-white mb-6">Our Approach</h2>
          <p>
            We don't sell software. We don't sell subscriptions. We sell outcomes.
            Every engagement starts with understanding your business, identifying
            the highest-ROI opportunities, and building AI solutions that deliver
            measurable results.
          </p>
          <p className="mt-4">
            We specialize in working with small and mid-size businesses (10–500
            employees) who are ready to adopt AI but need a trusted partner to
            guide them.
          </p>
        </div>
      </div>
    </section>
  );
}
