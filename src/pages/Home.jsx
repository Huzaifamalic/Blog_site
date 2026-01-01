import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 flex flex-col items-center justify-center p-10">
      
      {/* Hero Section */}
      <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-3xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
          Welcome to My Tech Blog
        </h1>
        <p className="text-gray-600 text-lg md:text-xl mb-6">
          Learn React, Tailwind, and modern web development step by step. 🚀
        </p>
        <Link
  to="/blog"
  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-medium text-lg shadow hover:bg-blue-700 transition"
>
  Explore Blogs
</Link>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-5xl w-full text-center">
        <div className="bg-white rounded-2xl shadow p-6 hover:scale-105 transition transform">
          <h3 className="text-xl font-semibold mb-2">React</h3>
          <p className="text-gray-600">
            Build fast and reusable UI components with React.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 hover:scale-105 transition transform">
          <h3 className="text-xl font-semibold mb-2">React Router</h3>
          <p className="text-gray-600">
            Navigate between pages without reloading your app.
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 hover:scale-105 transition transform">
          <h3 className="text-xl font-semibold mb-2">Tailwind CSS</h3>
          <p className="text-gray-600">
            Create beautiful and responsive UIs easily.
          </p>
        </div>
      </div>
    </div>
  );
}
