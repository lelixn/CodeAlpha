import {
    LayoutDashboard,
    Compass,
    PlusCircle,
    LogOut
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <aside className="w-72 min-h-screen bg-white/5 border-r border-white/10 p-6 flex flex-col justify-between">
            <div>
                <Link to="/" className="block text-3xl font-black bg-gradient-to-r from-indigo-400 to-violet-500 bg-clip-text text-transparent mb-12">
                    EventHub
                </Link>

                <nav className="space-y-4">
                    <Link
                        to="/dashboard"
                        className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition duration-250 font-medium"
                    >
                        <LayoutDashboard size={20} className="text-indigo-400" />
                        Dashboard
                    </Link>

                    <Link
                        to="/events"
                        className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition duration-250 font-medium"
                    >
                        <Compass size={20} className="text-indigo-400" />
                        Browse Events
                    </Link>

                    <Link
                        to="/create-event"
                        className="flex items-center gap-3 text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl transition duration-250 font-medium"
                    >
                        <PlusCircle size={20} className="text-indigo-400" />
                        Create Event
                    </Link>
                </nav>
            </div>

            <button
                onClick={handleLogout}
                className="flex items-center gap-3 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 px-4 py-3 rounded-xl transition duration-250 font-semibold mt-auto"
            >
                <LogOut size={20} />
                Logout
            </button>
        </aside>
    );
};

export default Sidebar;