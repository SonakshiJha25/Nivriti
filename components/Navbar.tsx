import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-black">

      <Navbar />

      <section className="pt-40 pb-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <p className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-4">
              Community Driven Safety
            </p>

            <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
              Travel safer.
              <br />
              Move smarter.
            </h1>

            <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">
              Nivriti helps people navigate safely using community-driven
              safety reports, live tracking, SOS support, and intelligent
              route awareness.
            </p>

            <div className="mt-10 flex items-center gap-4">

              <button className="bg-black text-white px-7 py-4 rounded-full text-sm font-medium hover:opacity-90 transition">
                Explore Map
              </button>

              <button className="border border-gray-300 px-7 py-4 rounded-full text-sm font-medium hover:bg-gray-100 transition">
                Learn More
              </button>

            </div>

          </div>

          {/* Right Side */}
          <div className="relative">

            <div className="h-[500px] rounded-[32px] bg-gradient-to-br from-gray-100 to-gray-200 border border-gray-300 shadow-xl flex items-center justify-center">

              <p className="text-gray-500 text-lg">
                Map Preview Coming Soon
              </p>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}