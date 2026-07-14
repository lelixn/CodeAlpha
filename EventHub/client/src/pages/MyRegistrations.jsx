import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getMyRegistrations, cancelRegistration } from "../services/registrationService";
import { CalendarDays, MapPin, XCircle, AlertCircle, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const res = await getMyRegistrations();
      setRegistrations(res.data.registrations);
    } catch (error) {
      toast.error("Failed to load registrations");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this registration?")) return;
    try {
      await cancelRegistration(id);
      toast.success("Registration Cancelled");
      fetchRegistrations();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Cancellation failed"
      );
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#050816] py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white">
                My Registrations
              </h1>
              <p className="text-slate-400 mt-2">
                Manage your signed up events and tickets.
              </p>
            </div>
            <Link
              to="/events"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-500/20 hover:scale-[1.02] active:scale-95 transition"
            >
              Browse More Events
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64 text-slate-400 font-medium">
              <div className="animate-pulse">Loading registrations...</div>
            </div>
          ) : registrations.length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center max-w-xl mx-auto space-y-6">
              <div className="inline-flex p-4 rounded-full bg-slate-800 text-slate-400 border border-slate-700/50">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-white">No Registrations Yet</h3>
              <p className="text-slate-400 leading-relaxed">
                You haven't registered for any events yet. Check out the events page to find interesting workshops, hackathons, and conferences happening soon!
              </p>
              <Link
                to="/events"
                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition"
              >
                Explore Events
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {registrations.map((reg) => {
                const event = reg.event;
                if (!event) return null;
                const isCancelled = reg.status === "Cancelled";

                return (
                  <motion.div
                    key={reg._id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#131B2E] border border-white/10 hover:border-white/20 rounded-2xl p-6 flex flex-col justify-between transition duration-300"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <span className="bg-indigo-600/20 text-indigo-400 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                          {event.category}
                        </span>
                        <div className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                          isCancelled
                            ? "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                            : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                        }`}>
                          {isCancelled ? (
                            <>
                              <XCircle size={14} />
                              Cancelled
                            </>
                          ) : (
                            <>
                              <CheckCircle2 size={14} />
                              Confirmed
                            </>
                          )}
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold text-white mt-4 line-clamp-1">
                        {event.title}
                      </h2>

                      <div className="mt-4 space-y-2 text-sm text-slate-300">
                        <div className="flex items-center gap-2">
                          <CalendarDays size={16} className="text-indigo-400" />
                          <span>{new Date(event.date).toLocaleDateString(undefined, {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-indigo-400" />
                          <span className="line-clamp-1">{event.venue}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t border-white/5 flex gap-4 items-center justify-between">
                      <Link
                        to={`/events/${event._id}`}
                        className="text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition"
                      >
                        View Event Page &rarr;
                      </Link>

                      {!isCancelled && (
                        <button
                          onClick={() => handleCancel(reg._id)}
                          className="flex items-center gap-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 border border-rose-500/20 px-4 py-2 rounded-xl text-sm font-semibold transition"
                        >
                          <XCircle size={16} />
                          Cancel Sign Up
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MyRegistrations;