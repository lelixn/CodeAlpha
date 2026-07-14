import {
  CalendarDays,
  MapPin,
  Users,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
  return (
    <div className="group bg-[#131B2E] rounded-3xl overflow-hidden border border-white/10 hover:border-indigo-500 transition duration-300">

      <div className="overflow-hidden">

        <img
          src={
            event.image ||
            "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200"
          }
          alt={event.title}
          className="h-60 w-full object-cover group-hover:scale-110 transition duration-500"
        />

      </div>

      <div className="p-6">

        <span className="bg-indigo-600/20 text-indigo-400 text-xs px-3 py-1 rounded-full">
          {event.category}
        </span>

        <h2 className="text-3xl font-bold mt-4">
          {event.title}
        </h2>

        <p className="text-slate-400 mt-3 line-clamp-2">
          {event.description}
        </p>

        <div className="mt-6 space-y-3">

          <div className="flex gap-3 items-center">
            <CalendarDays size={18} />
            {new Date(event.date).toLocaleDateString()}
          </div>

          <div className="flex gap-3 items-center">
            <MapPin size={18} />
            {event.venue}
          </div>

          <div className="flex gap-3 items-center">
            <Users size={18} />
            {event.seats} Seats Left
          </div>

        </div>

        <Link
          to={`/events/${event._id}`}
          className="mt-8 flex justify-center items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 py-3 rounded-xl font-semibold hover:scale-[1.02] transition"
        >
          View Details
          <ArrowRight size={18} />
        </Link>

      </div>

    </div>
  );
};

export default EventCard;