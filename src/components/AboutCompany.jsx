function AboutCompany() {
  return (
    <section id="about" className="py-24 px-10 bg-gray-100">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">
          ABOUT THE COMPANY
        </h2>

        <h3 className="text-5xl font-bold text-slate-900 mb-6">
          Building Future-Ready Digital Solutions
        </h3>

        <p className="max-w-5xl mx-auto text-lg text-gray-600">
          We are a technology-driven software company specializing
          in MERN stack development and cross-platform Flutter app
          development for Android and iOS, helping businesses
          automate workflows, simplify operations, and accelerate
          growth.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">

        {/* Left Side Stats */}
        <div className="grid grid-cols-2 gap-6">

          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-4xl font-bold">99.99%</h3>
            <p className="font-semibold mt-2">System Uptime</p>
            <p className="text-sm text-gray-300 mt-2">
              Bulletproof infrastructure resilience
            </p>
          </div>

          <div className="bg-blue-900 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-4xl font-bold">10+</h3>
            <p className="font-semibold mt-2">Projects Deployed</p>
            <p className="text-sm text-gray-300 mt-2">
              SaaS, Apps, POS platforms
            </p>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-4xl font-bold">1K+</h3>
            <p className="font-semibold mt-2">Global End-Users</p>
            <p className="text-sm text-gray-300 mt-2">
              Scale-tested concurrency load
            </p>
          </div>

          <div className="bg-blue-900 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-4xl font-bold">2+</h3>
            <p className="font-semibold mt-2">
              Dedicated Architects
            </p>
            <p className="text-sm text-gray-300 mt-2">
              Expert engineering personnel
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="space-y-6">

          <div className="bg-slate-100 p-8 rounded-2xl shadow-lg">
            <h3 className="text-3xl font-bold mb-4">
              Engineered for Performance. Built for Scalability.
            </h3>

            <p className="text-gray-600 mb-4">
              We specialize in creating modern web and mobile
              systems, focusing on robust MERN stack web
              development and native-performance Flutter
              application development for iOS and Android.
            </p>

            <p className="text-gray-600 mb-6">
              From startups to enterprises, we build custom
              software solutions that create measurable business
              impact.
            </p>

            <div className="grid grid-cols-2 gap-3 font-medium">
              <div>✓ MERN Stack</div>
              <div>✓ Flutter App Dev</div>
              <div>✓ iOS & Android</div>
              <div>✓ Network Marketing</div>
              <div>✓ Digital Marketing</div>
              <div>✓ Meta Ads & Shopify</div>
              <div>✓ Lifetime Support</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-white border p-6 rounded-2xl shadow-md">
              <h4 className="text-2xl font-bold mb-3">
                Our Mission
              </h4>

              <p className="text-gray-600 mb-4">
                To empower businesses with intelligent technology
                that improves efficiency, enhances customer
                experience, and drives long-term success.
              </p>

              <button className="text-blue-700 font-semibold">
                Read More →
              </button>
            </div>

            <div className="bg-white border p-6 rounded-2xl shadow-md">
              <h4 className="text-2xl font-bold mb-3">
                Our Vision
              </h4>

              <p className="text-gray-600 mb-4">
                To build future-proof, highly-secure, and
                automation-driven software systems that form the
                digital backbone of modern enterprises.
              </p>

              <button className="text-blue-700 font-semibold">
                Read More →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default AboutCompany;