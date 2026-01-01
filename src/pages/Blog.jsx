import { Link } from "react-router-dom";
import blogs from "../data/blogs";

export default function Blog() {
  return (
    <div className="p-10 grid md:grid-cols-2 gap-6">
      {blogs.map((blog) => (
        <div
          key={blog.id}
          className="bg-white shadow rounded-xl overflow-hidden"
        >
          <img
            src={blog.image}
            alt={blog.title}
            className="h-48 w-full object-cover"
          />

          <div className="p-6">
            <span className="text-sm text-blue-600 font-medium">
              {blog.category}
            </span>

            <h2 className="text-xl font-semibold mt-2">
              {blog.title}
            </h2>

            <Link
              to={`/blog/${blog.id}`}
              className="text-blue-600 mt-3 inline-block hover:underline"
            >
              Read More →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
