import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { getOrganizerStats, deleteEvent } from "../services/eventService";
import { CalendarDays, MapPin, Edit, Trash2, PlusCircle, Users, CalendarCheck, BadgeCheck, LayoutGrid } from "lucide-react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalRegistrations: 0,
    totalSeatsLeft: 0,
  });
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const res = await getOrganizerStats();
      setStats(res.data.stats);
      setEvents(res.data.events);
    } catch (err) {
      toast.error("Failed to load dashboard metrics");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event? This will cancel all registrations!")) return;
    try {
      await deleteEvent(id);
      toast.success("Event Deleted Successfully");
      loadDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete event");
    }
  };

  return (
    <div className="flex bg-[#050816] min-h-screen text-white">
      <Sidebar />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              Organizer Dashboard
            </h1>
            <p className="text-gray-400 mt-2">
              Monitor event metrics and manage registrations.
            </p>
          </div>
          <Link
            to="/create-event"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-95 transition"
          >
            <PlusCircle size={18} />
            Create Event
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">
            <div className="animate-pulse">Loading dashboard...</div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Stats Cards */}
            <div className="grid sm:grid-cols-3 gap-6">
              <StatCard title="Events Hosted" value={stats.totalEvents} icon={LayoutGrid} color="indigo" />
              <StatCard title="Total Registrations" value={stats.totalRegistrations} icon={BadgeCheck} color="violet" />
              <StatCard title="Total Seats Left" value={stats.totalSeatsLeft} icon={CalendarCheck} color="emerald" />
            </div>

            {/* Organizer's Events List */}
            <div>
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Users size={22} className="text-indigo-400" />
                Manage Events
              </h2>

              {events.length === 0 ? (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center max-w-xl mx-auto space-y-4">
                  <h3 className="text-xl font-bold">No Events Created</h3>
                  <p className="text-gray-400">
                    You haven't created any events yet. Click the button above to host your first workshop, meetup or hackathon!
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {events.map((event) => (
                    <motion.div
                      key={event._id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-[#131B2E] border border-white/10 hover:border-indigo-500/40 rounded-2xl overflow-hidden p-6 flex flex-col justify-between transition duration-300 group"
                    >
                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <span className="bg-indigo-600/20 text-indigo-400 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                            {event.category}
                          </span>
                          <span className="text-xs text-gray-400">
                            {event.seats} Seats Left
                          </span>
                        </div>

                        <h3 className="text-2xl font-bold mt-4 line-clamp-1 group-hover:text-indigo-400 transition">
                          {event.title}
                        </h3>
                        <p className="text-gray-400 mt-2 text-sm line-clamp-2 leading-relaxed">
                          {event.description}
                        </p>

                        <div className="mt-4 space-y-2 text-xs text-gray-300">
                          <div className="flex items-center gap-2">
                            <CalendarDays size={14} className="text-indigo-400" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin size={14} className="text-indigo-400" />
                            <span className="line-clamp-1">{event.venue}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-8 pt-4 border-t border-white/5 flex justify-end gap-3">
                        <Link
                          to={`/edit-event/${event._id}`}
                          className="flex items-center gap-1.5 bg-indigo-600/10 hover:bg-indigo-600 text-indigo-400 hover:text-white border border-indigo-500/20 hover:border-transparent px-4 py-2 rounded-xl text-sm font-semibold transition"
                        >
                          <Edit size={16} />
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(event._id)}
                          className="flex items-center gap-1.5 bg-rose-500/10 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/20 hover:border-transparent px-4 py-2 rounded-xl text-sm font-semibold transition"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;