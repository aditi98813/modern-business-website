import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-16 py-5 bg-white shadow-lg sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <img src={logo} alt="White Mirror Solution" className="h-10 w-auto" />

        <h1 className="text-2xl font-bold text-blue-900">
          White Mirror Solution
        </h1>
      </div>

      <ul className="flex gap-8 font-medium text-gray-700">
        <li className="cursor-pointer hover:text-blue-600">Home</li>
        <li>
          <a href="#contact" className="cursor-pointer hover:text-blue-600">
            Services
          </a>
        </li>

        <li>
          <a href="#about" className="hover:text-blue-600">
            About
          </a>
        </li>
        <li>
          <Link to="/projects" className="hover:text-blue-600">
            Projects
          </Link>
        </li>

        <li>
          <Link to="/Blogs" className="hover:text-blue-600">
            Blogs
          </Link>
        </li>
        <li>
          <Link to="/Products" className="hover:text-blue-600">
            Products
          </Link>
        </li>
        <li>
          <Link to="/Careers" className="hover:text-blue-600">
            Careers
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
