import { Link } from "react-router-dom";
import travelBooking from "../assets/travelBooking.png";
import solarEnergy from "../assets/solarEnergy.png";
import ecommerce from "../assets/e-commerce.png";
import mehndiArt from "../assets/mehndiArt.png";

function Projects() {
  const projects = [
    {
      image: travelBooking,
      category: "WEB APP / TRAVEL PLATFORM",
      title: "Prisha Travel Booking Platform",
      description:
        "A modern travel and tour booking platform designed for seamless destination discovery, package browsing, and customer inquiries.",
      tags: ["React.js", "Tailwind CSS", "Node.js"],
    },
    {
      image: solarEnergy,
      category: "ENTERPRISE / SOLAR WEBSITE",
      title: "Arvie Solar Energy Platform",
      description:
        "A professional solar solutions website built for showcasing renewable energy services and lead generation.",
      tags: ["React.js", "Tailwind CSS", "SEO"],
    },
    {
      image: ecommerce,
      category: "ENTERPRISE SAAS",
      title: "Omnipoint Business Solutions",
      description:
        "A scalable business platform for enterprise workflows and client management.",
      tags: ["MERN Stack", "Dashboard", "API"],
    },
    {
      image: mehndiArt,
      category: "CREATIVE PORTFOLIO",
      title: "Rinku Mehndi Art Studio",
      description:
        "An elegant portfolio and booking platform for bridal mehndi designs and inquiries.",
      tags: ["React.js", "Booking", "Gallery"],
    },
  ];

  return (
    <section className="py-20 px-6 bg-slate-50">
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-blue-600 font-semibold">OUR PROJECTS</p>

        <h2 className="text-4xl md:text-5xl font-bold mt-3">
          Featured Project Portfolio
        </h2>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-md border hover:shadow-xl transition"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-5">
              <p className="text-blue-600 text-xs font-semibold mb-2">
                {project.category}
              </p>

              <h3 className="text-xl font-bold mb-2">{project.title}</h3>

              <p className="text-gray-600 text-sm mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-gray-100 px-2 py-1 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <button className="text-blue-600 text-sm font-semibold">
                Visit Website ↗
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA (removed tabs completely) */}
      <div className="bg-white rounded-2xl shadow-md border mt-16 p-8 text-center max-w-5xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-bold mb-3">
          Have a Custom Project Concept?
        </h3>

        <p className="text-gray-600 mb-6">
          Partner with WhiteMirror Solution to build modern Web Apps, SaaS
          platforms, dashboards, and portfolios.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            to="/#contact"
            className="inline-flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500 text-white px-10 py-4 rounded-xl font-semibold transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl active:scale-95"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Projects;
