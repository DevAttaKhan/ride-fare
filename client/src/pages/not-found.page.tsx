// components/common/NotFound.jsx
import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

export const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 px-6 text-center">
      <AlertTriangle className="text-red-500 mb-4" size={48} />
      <h1 className="text-4xl font-extrabold text-gray-800 mb-2">404</h1>
      <p className="text-lg text-gray-600 mb-6">
        Oops! The page you're looking for doesn't exist.
      </p>
      <Link
        to="/"
        className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded transition duration-200"
      >
        Back to Home
      </Link>
    </div>
  );
};
