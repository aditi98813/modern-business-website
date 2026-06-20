import resturantpos from "../assets/resturantpos.png";
import hospitality from "../assets/hospitality.png";
import taskForce from "../assets/taskForce.png";
import { Link } from "react-router-dom";

function Products() {
  return (
    <section id="products" className="py-24 px-10 bg-slate-50">
      <div className="text-center mb-16">
        <p className="text-blue-600 font-semibold mb-2">OUR PRODUCTS</p>

        <h2 className="text-5xl font-bold mb-6">
          Bespoke Products Built for Performance
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600">
          Explore our range of production-ready systems designed, written, and
          deployed by our team.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Product 1 */}
        <div className="bg-white rounded-3xl border shadow-lg overflow-hidden">
          <img
            src={resturantpos}
            alt="Dineats POS"
            className="w-full h-56 object-contain bg-white p-0"
          />

          <div className="p-6">
            <p className="text-orange-500 text-sm font-semibold mb-2">
              RESTAURANT & POS
            </p>

            <h3 className="text-2xl font-bold mb-4">Dineats POS</h3>

            <p className="text-gray-600 mb-6">
              All-in-one cloud-based restaurant management and POS solution
              featuring billing, live table tracking and analytics.
            </p>

            <button className="text-blue-600 font-semibold">
              Explore Product →
            </button>
          </div>
        </div>

        {/* Product 2 */}
        <div className="bg-white rounded-3xl border shadow-lg overflow-hidden">
          <img
            src={hospitality}
            alt="Hospitality Management"
            className="w-full h-56 object--contain bg-white p-0"
          />

          <div className="p-6">
            <p className="text-green-600 text-sm font-semibold mb-2">
              HOSPITALITY
            </p>

            <h3 className="text-2xl font-bold mb-4">WMS | Hotel Management</h3>

            <p className="text-gray-600 mb-6">
              Enterprise-grade hospitality management system featuring
              reservations, occupancy tracking and automated guest management.
            </p>

            <button className="text-blue-600 font-semibold">
              Explore Product →
            </button>
          </div>
        </div>

        {/* Product 3 */}
        <div className="bg-white rounded-3xl border shadow-lg overflow-hidden">
          <img
            src={taskForce}
            alt="TaskForce CRM"
            className="w-full h-56 object--contain bg-white p-0"
          />

          <div className="p-6">
            <p className="text-blue-600 text-sm font-semibold mb-2">
              CRM & HRM
            </p>

            <h3 className="text-2xl font-bold mb-4">TaskForce CRM & HRM</h3>

            <p className="text-gray-600 mb-6">
              Comprehensive CRM and employee management platform featuring
              pipelines, HR database and payroll tools.
            </p>

            <button className="text-blue-600 font-semibold">
              Explore Product →
            </button>
          </div>
        </div>
      </div>

      
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-10 py-4 rounded-xl font-semibold transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl active:scale-95"
          >
            Start a Project
          </Link>
        </div>
      
    </section>
  );
}

export default Products;
