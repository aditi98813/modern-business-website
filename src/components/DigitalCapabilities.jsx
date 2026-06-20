function DigitalCapabilities() {
  return (
    <section id="services" className="py-20 px-10 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-4">
        Our Digital Capabilities
      </h2>

      <p className="text-center text-gray-600 max-w-4xl mx-auto mb-12">
        Premium software solutions designed to scale businesses
        with modern technology and automation.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold mb-3">
            MERN Stack Development
          </h3>
          <p>
            Modern web applications using MongoDB, Express,
            React and Node.js.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold mb-3">
            Flutter (Android & iOS)
          </h3>
          <p>
            Cross-platform mobile applications with native
            performance.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold mb-3">
            iOS & Android Individual
          </h3>
          <p>
            Native mobile development using Swift,
            Kotlin and Java.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold mb-3">
            Network Marketing
          </h3>
          <p>
            Secure MLM and network marketing software
            solutions.
          </p>
        </div>

      </div>
    </section>
  );
}

export default DigitalCapabilities;