import { Link } from "react-router-dom";
import blog from "../assets/blog.png";
import career from "../assets/career.png";

function Blogs() {
  const blogs = [
    {
      image: blog,
      category: "WMS EDITORIAL FEED",
      title: "Insights & Tech Telemetry",
      description:
        "Discover articles from system engineers, architects, and designers covering SaaS development, cloud infrastructure, and scalability.",
      date: "5/29/2026",
      author: "WMS Administrator",
      link: "/blogs/test-blog",
    },
    {
      image: career,
      category: "CAREER GUIDE",
      title: "How to Start a Career in IT in 2026",
      description:
        "A practical roadmap covering skills, projects, certifications, and job preparation for beginners entering the IT industry.",
      date: "5/28/2026",
      author: "WMS Editorial Team",
      link: "/blogs/career-blog",
    },
  ];

  return (
    <section className="py-20 px-6 bg-slate-50">
      <div className="text-center mb-14">
        <p className="text-blue-600 font-semibold">WMS BLOGS</p>

        <h2 className="text-4xl md:text-5xl font-bold mt-3">
          Editorial Insights & Tech Articles
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mt-4">
          Insights from engineers, designers, and developers on modern SaaS,
          cloud systems, AI, and software engineering practices.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {blogs.map((blog, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-md border hover:shadow-xl transition"
          >
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-52 object-contain bg-white"
            />

            <div className="p-6">
              <p className="text-blue-600 text-xs font-semibold mb-2">
                {blog.category}
              </p>

              <h3 className="text-xl font-bold mb-2">{blog.title}</h3>

              <p className="text-gray-600 text-sm mb-4">
                {blog.description}
              </p>

              <div className="text-xs text-gray-500 mb-4">
                {blog.date} • {blog.author}
              </div>

              <Link
                to={blog.link}
                className="text-blue-600 font-semibold text-sm"
              >
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-md border mt-16 p-8 text-center max-w-5xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-bold mb-3">
          Want More Technical Insights?
        </h3>

        <p className="text-gray-600 mb-6">
          Stay updated with SaaS development, AI systems, cloud architecture,
          and modern engineering practices.
        </p>

        <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-xl font-semibold">
          Explore More Articles
        </button>
      </div>
    </section>
  );
}

export default Blogs;