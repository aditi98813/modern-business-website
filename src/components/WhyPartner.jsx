function WhyPartner() {
  return (
    <section className="py-24 px-10 bg-white">

      <div className="text-center mb-16">
        <p className="text-blue-600 font-semibold mb-2">
          WHY PARTNER WITH US
        </p>

        <h2 className="text-5xl font-bold mb-6">
          Why Businesses Choose Us
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600">
          We build scalable software designed for the future,
          engineered with business-focused automation and
          unmatched technical excellence.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Card 1 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border">
          <h3 className="text-5xl font-bold text-blue-600 mb-4">
            99.99%
          </h3>

          <p className="font-semibold text-lg mb-4">
            Uptime SLA
          </p>

          <h4 className="text-2xl font-bold mb-4">
            Secure & Scalable
          </h4>

          <p className="text-gray-600 mb-6">
            Scalable and secure software architecture designed
            to handle peak business loads without compromise.
          </p>

          <button className="text-blue-600 font-semibold">
            Learn More →
          </button>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border">
          <h3 className="text-5xl font-bold text-blue-600 mb-4">
            100%
          </h3>

          <p className="font-semibold text-lg mb-4">
            Lighthouse Score
          </p>

          <h4 className="text-2xl font-bold mb-4">
            Premium UI/UX
          </h4>

          <p className="text-gray-600 mb-6">
            Modern UI/UX with premium user experiences and
            smooth micro-interactions that drive engagement.
          </p>

          <button className="text-blue-600 font-semibold">
            Learn More →
          </button>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-8 rounded-3xl shadow-lg border">
          <h3 className="text-5xl font-bold text-blue-600 mb-4">
            3×
          </h3>

          <p className="font-semibold text-lg mb-4">
            Faster Delivery
          </p>

          <h4 className="text-2xl font-bold mb-4">
            Future-Ready Stack
          </h4>

          <p className="text-gray-600 mb-6">
            Built on high-performance modern frameworks for
            maximum speed, maintainability, and longevity.
          </p>

          <button className="text-blue-600 font-semibold">
            Learn More →
          </button>
        </div>

      </div>

    </section>
  );
}

export default WhyPartner;