import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, User as UserIcon, Calendar, LayoutDashboard } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#050816]/75 backdrop-blur-md border-b border-white/10 px-6 md:px-12 py-4 flex justify-between items-center transition duration-300">
      <Link to="/" className="text-2xl md:text-3xl font-extrabold tracking-wider bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent hover:scale-[1.02] transition">
        EventHub
      </Link>

      <div className="flex items-center gap-6 text-sm font-semibold">
        <Link to="/events" className="text-gray-300 hover:text-white transition py-2">
          Events
        </Link>

        {user ? (
          <>
            {user.role === "organizer" ? (
              <>
                <Link to="/dashboard" className="text-gray-300 hover:text-white transition flex items-center gap-1.5 py-2">
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>
                <Link to="/create-event" className="text-gray-300 hover:text-white transition flex items-center gap-1.5 py-2">
                  <Calendar size={16} />
                  Create Event
                </Link>
              </>
            ) : (
              <Link to="/my-registrations" className="text-gray-300 hover:text-white transition flex items-center gap-1.5 py-2">
                <Calendar size={16} />
                My Registrations
              </Link>
            )}

            <div className="h-4 w-[1px] bg-white/10" />

            <div className="flex items-center gap-2 text-indigo-400">
              <UserIcon size={16} />
              <span className="hidden md:inline">{user.name}</span>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 px-3 py-1.5 rounded-lg transition"
            >
              <LogOut size={16} />
              <span className="hidden md:inline">Logout</span>
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-gray-300 hover:text-white transition py-2">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-95 transition"
            >
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;