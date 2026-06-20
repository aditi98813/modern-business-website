function Difference() {
  return (
    <section className="py-24 px-10 bg-slate-50">
      <div className="text-center mb-16">
        <p className="text-blue-600 font-semibold mb-2">THE DIFFERENCE</p>

        <h2 className="text-5xl font-bold">
          Traditional Agencies vs WhiteMirror Solution
        </h2>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Traditional Agencies */}
        <div className="bg-white p-8 rounded-3xl border shadow-lg">
          <h3 className="text-3xl font-bold mb-8">Traditional Agencies</h3>

          <div className="space-y-4 text-gray-700">
            <p>❌ Legacy monolithic architectures</p>

            <p>❌ Generic, clunky and outdated UI/UX templates</p>

            <p>❌ Bloated off-the-shelf software packages</p>

            <p>❌ Low-speed, unoptimized hosting setups</p>

            <p>❌ High-maintenance manuals with no support</p>
          </div>

          <div className="mt-10 bg-red-100 text-red-700 px-4 py-3 rounded-xl font-semibold">
            STATUS: LEGACY ARCHITECTURE
          </div>
        </div>

        {/* Our Solution */}
        <div className="bg-white p-8 rounded-3xl border shadow-lg">
          <h3 className="text-3xl font-bold mb-8">Our Solution</h3>

          <div className="space-y-4 text-gray-700">
            <p>✅ Future-ready tech stack (MERN Stack, Flutter, Next.js)</p>

            <p>✅ Custom web & cross-platform mobile development</p>

            <p>✅ High-performance, edge-optimized loading speeds</p>

            <p>✅ Automation-driven background workflows</p>

            <p>✅ 24/7 Dedicated technical support SLA</p>
          </div>

          <div className="mt-10 bg-green-100 text-green-700 px-4 py-3 rounded-xl font-semibold">
            STATUS: PRODUCTION OPTIMIZED
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a
          href="#contact"
          className="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl active:scale-95"
        >
          Start Building With Us
        </a>
      </div>
    </section>
  );
}

export default Difference;
