 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-[#ffe5d9] text-[#4b2e2e] relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-[#4b2e2e] text-[#ffe5d9] p-3 rounded-full shadow-lg hover:opacity-80">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#contact" className="bg-[#4b2e2e] text-[#ffe5d9] p-3 rounded-full shadow-lg hover:opacity-80">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#about" className="bg-[#4b2e2e] text-[#ffe5d9] p-3 rounded-full shadow-lg hover:opacity-80">✈️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-[#ffe5d9] to-[#fcd5ce]"
      >
        <h1 className="text-5xl font-extrabold mb-4">International Air Graphics ✈️</h1>
        <p className="text-lg max-w-2xl mb-6 text-[#5c4033]">
          Explore global air traffic, flight data, and graphical insights about international aviation.
        </p>
        <a
          href="#features"
          className="bg-[#4b2e2e] text-[#ffe5d9] px-6 py-3 rounded-full font-semibold shadow hover:opacity-90 transition"
        >
          Discover More
        </a>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-[#ffe5d9]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-[#fcd5ce] rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🌍 Global Flight Data</h3>
              <p>Visualize worldwide air routes and passenger traffic.</p>
            </div>
            <div className="p-6 bg-[#fcd5ce] rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📈 Air Traffic Trends</h3>
              <p>Analyze trends in air traffic and aviation growth.</p>
            </div>
            <div className="p-6 bg-[#fcd5ce] rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🛰️ Modern Insights</h3>
              <p>Interactive maps and graphical visuals for aviation lovers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Insights Section */}
      <section id="data" className="py-20 px-6 bg-[#fcd5ce]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Air Traffic Insights</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-[#ffe5d9] rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">📊 Top Routes</h3>
              <p>Most popular routes: New York → London, Dubai → Paris, Tokyo → Los Angeles.</p>
            </div>
            <div className="p-6 bg-[#ffe5d9] rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🛫 Passenger Growth</h3>
              <p>International passengers grew by <b>7.5%</b> in the last year.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-[#ffe5d9]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About This Platform</h2>
          <p className="text-[#5c4033] max-w-2xl mx-auto mb-8">
            This platform provides visualized air traffic and aviation insights for researchers, businesses, and travelers worldwide.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-[#fcd5ce]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="mb-8 text-[#5c4033]">Have questions about global aviation? Get in touch.</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@airgraphics.com" className="text-[#4b2e2e]">info@airgraphics.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-[#4b2e2e]">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border border-[#4b2e2e] bg-[#ffe5d9] text-[#4b2e2e] p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border border-[#4b2e2e] bg-[#ffe5d9] text-[#4b2e2e] p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border border-[#4b2e2e] bg-[#ffe5d9] text-[#4b2e2e] p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-[#4b2e2e] text-[#ffe5d9] py-3 px-6 rounded-full hover:opacity-90 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#4b2e2e] text-[#ffe5d9] py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} International Air Graphics. All rights reserved.</p>
        <p>📧 info@airgraphics.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
