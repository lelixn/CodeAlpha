import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { CalendarDays, MapPin, Users, Tag } from "lucide-react";
import { getEventById } from "../services/eventService";
import { registerEvent } from "../services/registrationService";
import toast from "react-hot-toast";

const EventDetails = () => {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    try {
      const res = await getEventById(id);
      setEvent(res.data.event);
    } catch (error) {
      toast.error("Failed to load event");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      await registerEvent(id);

      toast.success("Successfully Registered 🎉");

      fetchEvent();

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  if (loading)
    return (
      <>
        <Navbar />
        <div className="text-center mt-20">Loading...</div>
      </>
    );

  return (
    <>
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">

        <img
          src={
            event.image ||
            "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200"
          }
          alt={event.title}
          className="rounded-2xl w-full h-[450px] object-cover"
        />

        <div className="mt-8">

          <h1 className="text-5xl font-bold">
            {event.title}
          </h1>

          <div className="flex flex-wrap gap-6 mt-6 text-slate-300">

            <div className="flex items-center gap-2">
              <CalendarDays size={20} />
              {new Date(event.date).toLocaleDateString()}
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={20} />
              {event.venue}
            </div>

            <div className="flex items-center gap-2">
              <Users size={20} />
              {event.seats} Seats Left
            </div>

            <div className="flex items-center gap-2">
              <Tag size={20} />
              {event.category}
            </div>

          </div>

          <p className="text-slate-400 mt-8 leading-8">
            {event.description}
          </p>

          <button
            onClick={handleRegister}
            className="mt-10 bg-indigo-600 hover:bg-indigo-700 px-8 py-4 rounded-xl font-semibold transition"
          >
            Register Now
          </button>

        </div>

      </div>
    </>
  );
};

export default EventDetails;