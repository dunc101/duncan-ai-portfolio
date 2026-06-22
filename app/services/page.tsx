export default function Services() {
  const packages = [
    {
      name: "AI Assessment",
      price: "$3,500 – $7,500",
      timeline: "2–3 weeks",
      desc: "Find your highest-ROI AI opportunities.",
      features: [
        "3 stakeholder interviews",
        "Process audit of 5–10 workflows",
        "AI opportunity ranking by ROI",
        "Written report + roadmap",
        "60-min findings presentation",
        "30-day follow-up support",
      ],
      cta: "Start Here",
      highlight: false,
    },
    {
      name: "AI Implementation",
      price: "$15,000 – $50,000",
      timeline: "4–12 weeks",
      desc: "Build and deploy custom AI agents for your business.",
      features: [
        "Everything in Assessment",
        "Custom AI solution design",
        "1–3 AI workflows built & deployed",
        "Team training sessions",
        "Documentation & SOPs",
        "60-day post-launch support",
      ],
      cta: "Most Popular",
      highlight: true,
    },
    {
      name: "Ongoing Advisory",
      price: "$3,000 – $15,000/mo",
      timeline: "3–6 month minimum",
      desc: "Continuous optimization and new AI capabilities.",
      features: [
        "Monthly strategy call",
        "4–10 hrs/mo advisory + build",
        "Priority support",
        "Quarterly business review",
        "New use case identification",
        "Team training as needed",
      ],
      cta: "Talk to Us",
      highlight: false,
    },
    {
      name: "Enterprise Transformation",
      price: "$50,000 – $200,000+",
      timeline: "3–12 months",
      desc: "Full-scale AI transformation across your organization.",
      features: [
        "Org-wide AI assessment",
        "Multi-department strategy",
        "3–5 business functions automated",
        "Custom agent development",
        "Data infrastructure setup",
        "Change management support",
      ],
      cta: "Contact Us",
      highlight: false,
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-blue-500 font-medium text-sm mb-4 tracking-wide uppercase text-center">
        Services
      </p>
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        AI Consulting Packages
      </h1>
      <p className="text-neutral-400 text-center mb-16 max-w-xl mx-auto">
        From first assessment to full transformation. Every engagement is
        fixed-price, outcome-focused, and built around your business.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        {packages.map((p) => (
          <div
            key={p.name}
            className={`rounded-2xl p-8 border ${
              p.highlight
                ? "border-blue-500 bg-blue-500/5"
                : "border-neutral-800 bg-neutral-900"
            }`}
          >
            {p.highlight && (
              <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                Most Popular
              </span>
            )}
            <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
            <div className="text-3xl font-bold text-blue-500 mb-1">
              {p.price}
            </div>
            <p className="text-neutral-500 text-sm mb-4">{p.timeline}</p>
            <p className="text-neutral-400 mb-6">{p.desc}</p>
            <ul className="space-y-3 mb-8">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-neutral-300">
                  <span className="text-blue-500 mt-0.5">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="/contact"
              className={`block text-center py-3 rounded-lg font-medium transition-colors ${
                p.highlight
                  ? "bg-blue-600 hover:bg-blue-500 text-white"
                  : "border border-neutral-700 hover:border-neutral-500 text-neutral-300"
              }`}
            >
              {p.cta}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
