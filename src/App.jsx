import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Projects from "./pages/Projects";
import Blogs from "./pages/Blogs";
import Careers from "./pages/Careers";
import Testblog from "./pages/Testblog";
import Careerblog from "./pages/Careerblog";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blogs/test-blog" element={<Testblog />} />
        <Route path="/blogs/career-blog" element={<Careerblog />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;