import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-24 pb-20 text-center">
        <p className="text-blue-500 font-medium text-sm mb-4 tracking-wide uppercase">
          AI Consulting & Automation
        </p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
          Your business runs on AI.
          <br />
          <span className="text-neutral-500">Let us build it.</span>
        </h1>
        <p className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          We design, build, and deploy custom AI agents and automations that
          save you time, cut costs, and scale your operations — without the
          enterprise price tag.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/roi"
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-8 py-3 rounded-lg transition-colors"
          >
            Calculate Your Savings
          </Link>
          <Link
            href="/services"
            className="border border-neutral-700 hover:border-neutral-500 text-neutral-300 font-medium px-8 py-3 rounded-lg transition-colors"
          >
            View Services
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-neutral-800 py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-16">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Assessment",
                desc: "We audit your operations, identify AI opportunities, and build a roadmap ranked by ROI.",
              },
              {
                step: "02",
                title: "Implementation",
                desc: "We build custom AI agents and automations tailored to your exact workflows.",
              },
              {
                step: "03",
                title: "Optimization",
                desc: "Ongoing tuning, new use cases, and support as your AI capabilities mature.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-blue-500 text-5xl font-bold mb-4 opacity-30">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-neutral-800 py-20 px-6">
        <div className="mx-auto max-w-6xl grid md:grid-cols-4 gap-8 text-center">
          {[
            { stat: "73%", label: "Avg Process Time Reduction" },
            { stat: "$47K", label: "Avg Annual Savings Per Client" },
            { stat: "10x", label: "ROI on Consulting Investment" },
            { stat: "90 days", label: "Average Time to Full Deployment" },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-4xl font-bold text-blue-500 mb-2">
                {item.stat}
              </div>
              <div className="text-neutral-400 text-sm">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Help */}
      <section className="border-t border-neutral-800 py-20 px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-4">
            Who We Help
          </h2>
          <p className="text-neutral-400 text-center mb-12 max-w-xl mx-auto">
            Small and mid-size businesses who know AI can help but don't have
            the internal expertise to make it happen.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "⚖️", name: "Law Firms", use: "Document review, research, client intake" },
              { icon: "🏥", name: "Healthcare", use: "Scheduling, billing, documentation" },
              { icon: "🏠", name: "Real Estate", use: "Lead qualification, market analysis" },
              { icon: "🛒", name: "E-commerce", use: "Support, inventory, personalization" },
              { icon: "📊", name: "Financial Services", use: "Compliance, reporting, analysis" },
              { icon: "🏭", name: "Manufacturing", use: "Quality control, forecasting" },
              { icon: "📣", name: "Marketing Agencies", use: "Content, campaigns, analytics" },
              { icon: "💼", name: "Professional Services", use: "Automation, research, intake" },
            ].map((item) => (
              <div
                key={item.name}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:border-neutral-700 transition-colors"
              >
                <div className="text-2xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-1">{item.name}</h3>
                <p className="text-neutral-500 text-sm">{item.use}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-neutral-800 py-20 px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to see what AI can do for your business?
          </h2>
          <p className="text-neutral-400 mb-8">
            Start with a free ROI calculation. Enter your numbers, see your
            potential savings in 60 seconds.
          </p>
          <Link
            href="/roi"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-medium px-8 py-3 rounded-lg transition-colors"
          >
            Calculate Your ROI
          </Link>
        </div>
      </section>
    </>
  );
}
