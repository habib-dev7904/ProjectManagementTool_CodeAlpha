import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-16 border-t bg-white py-6">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        <div className="text-gray-600">
          © 2026 Project Management Tool
        </div>

        <Link
          to="/profile"
          className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
        >
          👤 View Profile
        </Link>

      </div>
    </footer>
  );
}

export default Footer;