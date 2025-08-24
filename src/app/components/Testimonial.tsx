export default function Testimonials() {
  const reviews = [
    { name: "Ravi, Worker", text: "Got hired for 3 jobs in a week. Super easy platform!" },
    { name: "Anita, Manager", text: "Found skilled workers quickly. Saved a lot of time." },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">What People Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="p-6 bg-gray-50 rounded-2xl shadow">
              <p className="text-gray-600">“{r.text}”</p>
              <div className="mt-4 font-semibold text-green-700">{r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
