import { useParams, useNavigate } from "react-router-dom";
import blogs from "../data/blogs";

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const blog = blogs.find((b) => b.id === Number(id));

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <img
        src={blog?.image}
        alt={blog?.title}
        className="w-full h-64 object-cover rounded-xl mb-6"
      />

      <span className="text-blue-600 font-medium">
        {blog?.category}
      </span>

      <h1 className="text-3xl font-bold mt-2">
        {blog?.title}
      </h1>

      <p className="mt-4 text-gray-700 leading-relaxed">
        {blog?.content}
      </p>

      <button
        onClick={() => navigate(-1)}
        className="mt-6 bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
      >
        ← Go Back
      </button>
    </div>
  );
}
