import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Blog from "./Blog";
import BlogDetail from "./BlogDetail";

export default function App() {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="bg-black text-white p-4 flex gap-6">
        <Link to="/" className="hover:text-gray-300">Home</Link>
        <Link to="/blog" className="hover:text-gray-300">Blog</Link>
      </nav>

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
