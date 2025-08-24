export default function Features() {
  const features = [
    {
      title: "For Workers",
      desc: "Create your profile, list your skills, and get discovered by managers easily.",
      icon: "🛠️",
    },
    {
      title: "For Managers",
      desc: "Browse workers with filters for skills, experience, and ratings.",
      icon: "👔",
    },
    {
      title: "Fast & Reliable",
      desc: "Real-time notifications and availability updates keep hiring smooth.",
      icon: "⚡",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-2xl shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold text-gray-800">{f.title}</h3>
              <p className="mt-2 text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
