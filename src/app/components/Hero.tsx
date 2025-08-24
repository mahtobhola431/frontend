export default function Hero() {
  return (
    <section className="bg-gray-50 py-20 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          Connecting <span className="text-green-600">Workers</span> with 
          <span className="text-green-600"> Managers</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600">
          A simple and reliable platform to match skilled labourers with managers looking for talent. 
          Find work. Find workers. Fast.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <a href="/register-worker" className="px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700">
            I’m a Worker
          </a>
          <a href="/managers" className="px-6 py-3 border border-green-600 text-green-700 rounded-xl hover:bg-green-600 hover:text-white">
            I’m a Manager
          </a>
        </div>
      </div>
    </section>
  );
}
