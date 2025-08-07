import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="w-full flex items-center justify-between px-6 py-3 bg-white shadow ">
      <div className="text-2xl font-bold text-blue-700">RideFare</div>
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium transition"
        title="Logout"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </header>
  );
};

export default Header;
