import { useState } from "react";

function Careers() {
  const [selectedFilter, setSelectedFilter] = useState("ALL");

  const jobs = [
    {
      title: "Senior Flutter Developer",
      location: "Indore",
      experience: "2 Years",
      category: "IT",
    },
  ];

  const filteredJobs =
    selectedFilter === "ALL"
      ? jobs
      : jobs.filter((job) => job.category === selectedFilter);

  return (
    <section className="py-20 px-6 bg-slate-50 min-h-screen">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold">
          Join Our Command Center
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-700 mt-3">
          Build the Future of Digital Solutions
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mt-4">
          We are looking for creative problem-solvers, software developers,
          and system designers. Explore our open role and join the WMS
          engineering team.
        </p>
      </div>

      {/* Filters */}
      <div className="flex justify-center gap-4 mb-10">
        <button
          onClick={() => setSelectedFilter("ALL")}
          className={`px-5 py-2 rounded-full border font-semibold transition-all duration-300 ${
            selectedFilter === "ALL"
              ? "bg-blue-600 text-white scale-105 shadow-md"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          ALL
        </button>

        <button
          onClick={() => setSelectedFilter("IT")}
          className={`px-5 py-2 rounded-full border font-semibold transition-all duration-300 ${
            selectedFilter === "IT"
              ? "bg-blue-600 text-white scale-105 shadow-md"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          IT
        </button>
      </div>

      {/* Job Cards */}
      <div className="max-w-3xl mx-auto space-y-5">
        {filteredJobs.map((job, index) => (
          <div
            key={index}
            className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition flex items-center justify-between"
          >
            <div>
              <h3 className="text-lg font-semibold">{job.title}</h3>

              <p className="text-gray-500 text-sm">
                {job.location} • Exp: {job.experience}
              </p>
            </div>

            <button className="text-blue-600 font-semibold text-sm hover:underline">
              View Specifications →
            </button>
          </div>
        ))}

        {filteredJobs.length === 0 && (
          <p className="text-center text-gray-500">
            No jobs available in this category.
          </p>
        )}
      </div>
    </section>
  );
}

export default Careers;