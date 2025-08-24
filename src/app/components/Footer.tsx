export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="text-white font-bold text-xl">LaborMatch</div>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="/" className="hover:text-white">Home</a>
          <a href="/workers" className="hover:text-white">Workers</a>
          <a href="/managers" className="hover:text-white">Managers</a>
          <a href="/contact" className="hover:text-white">Contact</a>
        </div>
        <p className="mt-4 md:mt-0">&copy; {new Date().getFullYear()} LaborMatch. All rights reserved.</p>
      </div>
    </footer>
  );
}
