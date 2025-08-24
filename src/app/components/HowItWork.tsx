export default function HowItWorks() {
  const steps = [
    { step: "1", title: "Register", desc: "Workers create profiles, managers sign up." },
    { step: "2", title: "Browse & Filter", desc: "Managers search by skills, ratings, or distance." },
    { step: "3", title: "Pick & Contact", desc: "Hire instantly via phone, email, or in-app." },
    { step: "4", title: "Work & Review", desc: "Workers complete jobs, get ratings and reviews." },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
              <div className="text-green-600 text-3xl font-bold">{s.step}</div>
              <h3 className="mt-4 text-xl font-semibold text-gray-800">{s.title}</h3>
              <p className="mt-2 text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
