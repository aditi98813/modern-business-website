import database from "../assets/image.png";
import businessauto from "../assets/bussinessauto.png";
import highspeed from "../assets/highspeed.png";

function FeatureHighlights() {
  return (
    <section className="py-24 px-10 bg-slate-50">

      {/* Heading */}
      <div className="text-center mb-20">
        <p className="text-blue-600 font-semibold mb-2">
          FEATURE HIGHLIGHTS
        </p>

        <h2 className="text-5xl font-bold mb-6">
          Engineered to Scale Your Operations
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600">
          We build software solutions that merge high-speed
          performance, clean integrations, and robust security.
        </p>
      </div>

      {/* Section 1 */}
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

        <div>
          <p className="text-blue-600 font-semibold mb-2">
            SCALABILITY & INFRASTRUCTURE
          </p>

          <h3 className="text-4xl font-bold mb-6">
            Scalable Cloud Architectures
          </h3>

          <p className="text-gray-600 mb-8">
            We deploy high-performance cloud infrastructure and
            databases engineered for extreme resilience, fast
            data sync, and enterprise-grade security.
          </p>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl shadow">
              ✓ Cloud-Based Infrastructure
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              ✓ Enterprise-Level Security
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              ✓ Scalable Architecture
            </div>
          </div>
        </div>

        <div>
          <img
            src={database}
            alt="Cloud Architecture"
            className="w-full rounded-3xl border shadow-lg"
          />
        </div>

      </div>

      {/* Section 2 */}
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

        <div>
          <img
            src={businessauto}
            alt="Business Automation"
            className="w-full rounded-3xl border shadow-lg"
          />
        </div>

        <div>
          <p className="text-blue-600 font-semibold mb-2">
            INTEGRATIONS & WORKFLOWS
          </p>

          <h3 className="text-4xl font-bold mb-6">
            Smart Business Automation
          </h3>

          <p className="text-gray-600 mb-8">
            Streamline your operations and automate manual work.
            Connect multiple systems with clean API gateways,
            webhooks, and secure third-party integrations.
          </p>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl shadow">
              ✓ Smart Business Automation
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              ✓ API & Third-Party Integrations
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              ✓ Real-Time Data Synchronization
            </div>
          </div>
        </div>

      </div>

      {/* Section 3 */}
      <div className="grid lg:grid-cols-2 gap-16 items-center">

        <div>
          <p className="text-blue-600 font-semibold mb-2">
            PERFORMANCE & ANALYTICS
          </p>

          <h3 className="text-4xl font-bold mb-6">
            High-Speed Digital Experiences
          </h3>

          <p className="text-gray-600 mb-8">
            Ensure your applications load in milliseconds.
            We build premium responsive systems accompanied
            by advanced analytics dashboards and real-time
            synchronization.
          </p>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl shadow">
              ✓ High-Speed Performance
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              ✓ Advanced Analytics Dashboards
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              ✓ Mobile Responsive Systems
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
              ✓ Multi-Platform Accessibility
            </div>
          </div>
        </div>

        <div>
          <img
            src={highspeed}
            alt="High Speed Digital Experiences"
            className="w-full rounded-3xl border shadow-lg"
          />
        </div>

      </div>

    </section>
  );
}

export default FeatureHighlights;