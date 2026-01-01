import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black text-white p-4 flex gap-6">
      <Link to="/" className="hover:text-gray-300">Home</Link>
      <Link to="/blog" className="hover:text-gray-300">Blog</Link>
    </nav>
  );
}
