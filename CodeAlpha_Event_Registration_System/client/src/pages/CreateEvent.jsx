import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createEvent } from "../services/eventService";
import Sidebar from "../components/Sidebar";

const CreateEvent = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    venue: "",
    date: "",
    seats: "",
    image: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createEvent(form);
      toast.success("Event Created Successfully 🎉");
      navigate("/dashboard");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-[#050816] min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6 md:p-12 overflow-y-auto max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-white">Create Event</h1>
          <p className="text-gray-400 mt-2">Publish a new event to the EventHub community.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 p-8 rounded-2xl space-y-6 shadow-xl backdrop-blur-md"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Event Title</label>
              <input
                name="title"
                placeholder="e.g. AI Hackathon"
                onChange={handleChange}
                required
                className="w-full p-3.5 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Category</label>
              <select
                name="category"
                onChange={handleChange}
                required
                defaultValue=""
                className="w-full p-3.5 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500 transition"
              >
                <option value="" disabled className="text-black">Select Category</option>
                <option value="Workshop" className="text-black">Workshop</option>
                <option value="Hackathon" className="text-black">Hackathon</option>
                <option value="Conference" className="text-black">Conference</option>
                <option value="Meetup" className="text-black">Meetup</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Venue</label>
              <input
                name="venue"
                placeholder="e.g. San Francisco Tech Hall"
                onChange={handleChange}
                required
                className="w-full p-3.5 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Date</label>
              <input
                type="date"
                name="date"
                onChange={handleChange}
                required
                className="w-full p-3.5 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Seats Available</label>
              <input
                type="number"
                name="seats"
                placeholder="e.g. 100"
                onChange={handleChange}
                required
                min="1"
                className="w-full p-3.5 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500 transition"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-300">Image URL</label>
              <input
                name="image"
                placeholder="e.g. https://images.unsplash.com/..."
                onChange={handleChange}
                className="w-full p-3.5 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500 transition"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-300">Description</label>
            <textarea
              name="description"
              placeholder="Write detailed information about the event..."
              onChange={handleChange}
              required
              rows="4"
              className="w-full p-3.5 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="w-1/2 py-3.5 rounded-xl border border-white/10 hover:bg-white/5 transition font-semibold text-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-1/2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 transition duration-300"
            >
              {loading ? "Publishing..." : "Publish Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEvent;