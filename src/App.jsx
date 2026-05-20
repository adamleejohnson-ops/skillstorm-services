export default function App() {
  const services = [
    {
      title: 'Electrical Repair',
      subtitle: 'Fast home assistance',
      image:
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Emergency Plumbing',
      subtitle: 'Available 24/7',
      image:
        'https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop',
    },
    {
      title: 'Premium Cleaning',
      subtitle: 'Spotless modern living',
      image:
        'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  return (
    <div className="bg-black text-white overflow-hidden min-h-screen font-sans">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-blue-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-purple-500/20 blur-3xl rounded-full" />
      </div>

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">
            SkillStorm
          </h1>

          <nav className="hidden md:flex items-center gap-10 text-sm text-white/70">
            <a href="#" className="hover:text-white transition">
              Services
            </a>
            <a href="#" className="hover:text-white transition">
              Explore
            </a>
            <a href="#" className="hover:text-white transition">
              Providers
            </a>
            <a href="#" className="hover:text-white transition">
              Support
            </a>
          </nav>

          <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-40 pb-32 px-8 text-center">
        <div className="max-w-6xl mx-auto">
          <p className="text-white/60 text-lg mb-6 tracking-[0.3em] uppercase">
            Next Generation Service Marketplace
          </p>

          <h2 className="text-7xl md:text-9xl font-semibold tracking-tight leading-none mb-10">
            Services.
            <br />
            Reimagined.
          </h2>

          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto leading-relaxed mb-12">
            Book trusted professionals with a premium experience inspired by
            modern design, real-time convenience, and elegant simplicity.
          </p>

          <div className="flex flex-wrap justify-center gap-5 mb-24">
            <button className="bg-white text-black px-10 py-5 rounded-full text-lg font-medium hover:scale-105 transition duration-300 shadow-2xl">
              Book a Service
            </button>

            <button className="border border-white/20 bg-white/5 backdrop-blur-xl px-10 py-5 rounded-full text-lg hover:bg-white/10 transition">
              Become a Provider
            </button>
          </div>

          {/* Floating Cards */}
          <div className="relative h-[700px] max-w-6xl mx-auto">
            <div className="absolute left-0 top-10 w-[320px] bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[40px] overflow-hidden shadow-2xl hover:-translate-y-3 transition duration-500">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop"
                className="h-[260px] w-full object-cover"
              />

              <div className="p-8 text-left">
                <p className="text-white/60 mb-2">Plumbing</p>
                <h3 className="text-3xl font-semibold mb-4">
                  Emergency Repairs
                </h3>
                <button className="bg-white text-black px-5 py-3 rounded-full font-medium">
                  Hire Now
                </button>
              </div>
            </div>

            <div className="absolute right-0 top-32 w-[360px] bg-white text-black rounded-[45px] overflow-hidden shadow-[0_20px_80px_rgba(255,255,255,0.2)] hover:-translate-y-4 transition duration-500">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
                className="h-[300px] w-full object-cover"
              />

              <div className="p-10 text-left">
                <p className="text-gray-500 mb-3">Premium Providers</p>
                <h3 className="text-4xl font-semibold leading-tight mb-5">
                  Verified professionals.
                  <br />
                  Delivered instantly.
                </h3>

                <button className="bg-black text-white px-6 py-4 rounded-full font-medium">
                  Explore
                </button>
              </div>
            </div>

            <div className="absolute left-[32%] bottom-0 w-[340px] bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 shadow-2xl hover:scale-105 transition duration-500">
              <p className="text-white/60 mb-4">Smart Experience</p>
              <h3 className="text-4xl font-semibold leading-tight mb-6">
                Real-time booking.
                <br />
                Seamless tracking.
              </h3>

              <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-green-400 animate-pulse" />
                <p className="text-white/70">Providers available nearby</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-8 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-white/50 text-lg mb-4 tracking-wider uppercase">
              Featured Services
            </p>

            <h3 className="text-6xl md:text-7xl font-semibold tracking-tight leading-tight">
              Built for modern homes.
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-xl hover:-translate-y-4 transition duration-500 shadow-2xl"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[450px] w-full object-cover group-hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8">
                  <p className="text-white/60 text-lg mb-2">
                    {service.subtitle}
                  </p>

                  <h4 className="text-4xl font-semibold mb-6 tracking-tight">
                    {service.title}
                  </h4>

                  <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:scale-105 transition">
                    Book Service
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10 px-8 backdrop-blur-xl bg-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-2xl font-semibold">SkillStorm</h4>
            <p className="text-white/50 mt-2">
              Designed for the future of services.
            </p>
          </div>

          <div className="flex gap-8 text-white/50 text-sm">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
            <a href="#">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

/*
PASTE THIS ENTIRE FILE INTO:

src/App.jsx

THEN SAVE.

This version includes:
- Floating glassmorphism cards
- Apple-inspired gradients
- Large cinematic typography
- Animated hover effects
- Premium dark mode aesthetic
- Layered floating panels
- Modern blur effects
- Luxury UI styling

*/
