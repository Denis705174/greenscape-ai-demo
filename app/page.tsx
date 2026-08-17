import { Leaf, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-emerald-500" />
            <span className="text-white text-xl font-bold tracking-tight">GreenScape Pro</span>
          </div>
          <div className="hidden md:flex gap-8 text-gray-300">
            <a href="#" className="hover:text-white transition">Services</a>
            <a href="#" className="hover:text-white transition">Portfolio</a>
            <a href="#" className="hover:text-white transition">Testimonials</a>
          </div>
          <a
            href="tel:+15125550123"
            className="inline-flex items-center bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-full font-medium transition"
          >
            Call Now
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative flex-grow flex items-center justify-center">
        {/* Background Image Layer */}
        <div 
          className="absolute inset-0 z-0"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        {/* Dark Overlay Layer */}
        <div className="absolute inset-0 bg-black/60 z-10" />

        {/* Content Layer */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-20">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg">
            Transform Your Yard Into a Masterpiece
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 drop-shadow-md">
            Premium Landscaping & Hardscaping Services. Get a free quote in 2 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#estimate"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition transform hover:scale-105"
            >
              Get a Free Estimate <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#portfolio"
              className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-lg font-bold transition transform hover:scale-105"
            >
              View Our Work
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
