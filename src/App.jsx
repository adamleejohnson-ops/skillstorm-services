export default function App() {
  const services = [
    {
      title: "Electrical Repair",
      subtitle: "Fast home assistance",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Emergency Plumbing",
      subtitle: "Available 24/7",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Premium Cleaning",
      subtitle: "Luxury home care",
      image:
        "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Background Glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-500/20 blur-3xl rounded-full" />
      </div>

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">SkillStorm</h1>

          <nav className="hidden md:flex gap-8 text-white/70">
            <a href="#">Services</a>
            <a href="#">Explore</a>
            <a href="#">Providers</a>
            <a href="#">Support</a>
          </nav>

          <button className="bg-white text-black px-5 py-2 rounded-full font-medium hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-36 md:pt-44 px-5 md:px-10 pb-20 text-center">
        <div className="max-w-6xl mx-auto">
          <p className="uppercase tracking-[0.3em] text-white/50 text-sm md:text-base mb-5">
            Next Generation Service Marketplace
          </p>

          <h2 className="text-5xl sm:text-6xl md:text-8xl font-semibold tracking-tight leading-none mb-8">
            Services.
            <br />
            Reimagined.
          </h2>

          <p className="text-white/60 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed mb-10">
            Book trusted professionals with a premium experience inspired by
            elegant simplicity and modern design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <button className="bg-white text-black px-8 py-4 rounded-full font-medium hover:scale-105 transition">
              Book a Service
            </button>

            <button className="border border-white/20 bg-white/5 backdrop-blur-xl px-8 py-4 rounded-full hover:bg-white/10 transition">
              Become a Provider
            </button>
          </div>

          {/* Floating Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[35px] overflow-hidden shadow-2xl hover:-translate-y-2 transition duration-500">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=1200&auto=format&fit=crop"
                className="h-[300px] w-full object-cover"
              />

              <div className="p-8 text-left">
                <p className="text-white/60 mb-2">Plumbing</p>

                <h3 className="text-3xl font-semibold mb-5">
                  Emergency Repairs
                </h3>

                <button className="bg-white text-black px-5 py-3 rounded-full">
                  Hire Now
                </button>
              </div>
            </div>

            <div className="bg-white text-black rounded-[35px] overflow-hidden shadow-[0_20px_80px_rgba(255,255,255,0.15)] hover:-translate-y-2 transition duration-500">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1200&auto=format&fit=crop"
                className="h-[300px] w-full object-cover"
              />

              <div className="p-8 text-left">
                <p className="text-gray-500 mb-2">Premium Providers</p>

                <h3 className="text-3xl font-semibold mb-5">
                  Verified professionals.
                </h3>

                <button className="bg-black text-white px-5 py-3 rounded-full">
                  Explore
                </button>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8 shadow-2xl hover:-translate-y-2 transition duration-500 text-left">
              <p className="text-white/60 mb-4">Smart Experience</p>

              <h3 className="text-3xl font-semibold mb-6 leading-tight">
                Real-time booking.
                <br />
                Seamless tracking.
              </h3>

              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />

                <p className="text-white/70">
                  Providers available nearby
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="px-5 md:px-10 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-white/50 uppercase tracking-wider mb-4">
              Featured Services
            </p>

            <h3 className="text-4xl md:text-6xl font-semibold tracking-tight">
              Built for modern homes.
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[35px] bg-white/5 border border-white/10 backdrop-blur-xl hover:-translate-y-2 transition duration-500"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-[420px] w-full object-cover group-hover:scale-105 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6">
                  <p className="text-white/60 mb-2">
                    {service.subtitle}
                  </p>

                  <h4 className="text-3xl font-semibold mb-5">
                    {service.title}
                  </h4>

                  <button className="bg-white text-black px-5 py-3 rounded-full">
                    Book Service
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-white/5 backdrop-blur-xl py-10 px-5 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-semibold">SkillStorm</h4>

            <p className="text-white/50 mt-2">
              Designed for the future of services.
            </p>
          </div>

          <div className="flex gap-6 text-white/50 text-sm">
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