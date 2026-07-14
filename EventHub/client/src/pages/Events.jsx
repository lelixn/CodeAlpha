import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import Navbar from "../components/Navbar";
import EventCard from "../components/EventCard";
import { getAllEvents } from "../services/eventService";

const categories = [
  "All",
  "Workshop",
  "Hackathon",
  "Conference",
  "Meetup",
];

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    let data = [...events];

    if (selected !== "All") {
      data = data.filter(
        (e) =>
          e.category?.toLowerCase() ===
          selected.toLowerCase()
      );
    }

    data = data.filter((e) =>
      e.title.toLowerCase().includes(search.toLowerCase())
    );

    setFiltered(data);
  }, [search, selected, events]);

  const loadEvents = async () => {
    try {
      const res = await getAllEvents();
      setEvents(res.data.events);
      setFiltered(res.data.events);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">

          <h1 className="text-6xl font-bold">
            Explore Events
          </h1>

          <p className="text-slate-400 mt-4">
            Find workshops, hackathons and conferences.
          </p>

        </div>

        <div className="relative mb-8">

          <Search
            size={20}
            className="absolute left-5 top-4 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search events..."
            className="w-full bg-[#131B2E] border border-white/10 rounded-2xl py-4 pl-14 pr-5 outline-none focus:border-indigo-500"
          />

        </div>

        <div className="flex flex-wrap gap-3 mb-10">

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setSelected(item)}
              className={`px-5 py-2 rounded-full transition ${
                selected === item
                  ? "bg-indigo-600"
                  : "bg-[#131B2E] hover:bg-indigo-600/30"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {loading ? (
          <div className="text-center py-20">
            Loading...
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            No Events Found
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {filtered.map((event) => (
              <EventCard
                key={event._id}
                event={event}
              />
            ))}
          </div>
        )}

      </section>
    </>
  );
};

export default Events;