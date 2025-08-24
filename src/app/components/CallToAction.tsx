export default function CallToAction() {
  return (
    <section className="bg-green-600 py-16 text-center text-white">
      <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
      <p className="mt-4 text-lg">Join now and make hiring or finding work simple.</p>
      <div className="mt-6 flex justify-center space-x-4">
        <a href="/register-worker" className="px-6 py-3 bg-white text-green-700 font-semibold rounded-xl hover:bg-gray-100">
          Register as Worker
        </a>
        <a href="/managers" className="px-6 py-3 border border-white text-white rounded-xl hover:bg-white hover:text-green-700">
          For Managers
        </a>
      </div>
    </section>
  );
}
