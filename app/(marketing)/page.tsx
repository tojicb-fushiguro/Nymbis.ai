import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
            AI Receptionist for DFW Contractors
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Never Miss a Customer Call{" "}
            <span className="text-indigo-700">in DFW.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
            NYMBIS AI handles your inbound calls, books appointments, and
            qualifies leads 24/7 so your team can focus on the job.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg hover:bg-indigo-800 transition-colors text-base"
            >
              Get Started Free
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center justify-center border border-gray-300 text-gray-700 font-semibold px-8 py-3 rounded-lg hover:border-indigo-400 hover:text-indigo-700 transition-colors text-base"
            >
              See How It Works
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            No credit card required · Cancel anytime · Setup in minutes
          </p>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
            Built for Home Service Contractors
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {valueProps.map((prop) => (
              <div key={prop.title} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-indigo-50 transition-colors">
                <div className="text-4xl mb-4">{prop.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{prop.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 bg-indigo-700 text-white">
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl sm:text-4xl font-extrabold mb-1">{stat.value}</p>
              <p className="text-indigo-200 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-4">
            Your Trade, Covered
          </h2>
          <p className="text-gray-600 text-center mb-10 max-w-xl mx-auto">
            NYMBIS AI is tuned for the way home service calls actually sound —
            dispatch, quotes, emergencies, and more.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 hover:border-indigo-400 hover:shadow-md transition-all text-center group"
              >
                <span className="text-3xl">{industry.icon}</span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-indigo-700">
                  {industry.name}
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/industries"
              className="text-indigo-700 font-semibold hover:underline text-sm"
            >
              View all industries →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Ready to stop missing calls?
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Join DFW contractors using NYMBIS AI to capture every lead, 24/7.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-indigo-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-indigo-500 transition-colors text-base"
          >
            Start for Free Today
          </Link>
        </div>
      </section>
    </>
  );
}

const valueProps = [
  {
    icon: "📞",
    title: "24/7 AI Answering",
    description:
      "Your AI receptionist never sleeps. Every call answered, every lead captured — even at 2am.",
  },
  {
    icon: "📅",
    title: "Automatic Scheduling",
    description:
      "The AI qualifies callers and books directly into your calendar. No back-and-forth.",
  },
  {
    icon: "🔌",
    title: "CRM Sync",
    description:
      "Connects with ServiceTitan, Housecall Pro, and Jobber so your team always has the right info.",
  },
  {
    icon: "🚨",
    title: "Emergency Routing",
    description:
      "Critical calls get flagged and routed immediately so urgent jobs never fall through the cracks.",
  },
  {
    icon: "📊",
    title: "Call Analytics",
    description:
      "See every call, booking, and missed opportunity in your dashboard. Know your numbers.",
  },
  {
    icon: "🤖",
    title: "Human-Sounding AI",
    description:
      "Trained on real home service calls. Sounds natural, handles objections, and represents your brand.",
  },
];

const stats = [
  { value: "342+", label: "Calls Handled Monthly" },
  { value: "28+", label: "Jobs Booked Per Month" },
  { value: "45 hrs", label: "Staff Hours Saved" },
  { value: "24/7", label: "Always On" },
];

const industries = [
  { slug: "hvac", name: "HVAC", icon: "❄️" },
  { slug: "plumbing", name: "Plumbing", icon: "🔧" },
  { slug: "electrical", name: "Electrical", icon: "⚡" },
  { slug: "roofing", name: "Roofing", icon: "🏠" },
  { slug: "landscaping", name: "Landscaping", icon: "🌿" },
  { slug: "pest-control", name: "Pest Control", icon: "🐛" },
  { slug: "cleaning", name: "Cleaning", icon: "🧹" },
  { slug: "garage-door", name: "Garage Doors", icon: "🚗" },
];
