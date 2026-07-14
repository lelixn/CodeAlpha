import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getEventById, updateEvent } from "../services/eventService";
import Sidebar from "../components/Sidebar";

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    venue: "",
    date: "",
    seats: "",
    image: "",
  });

  useEffect(() => {
    fetchEventDetails();
  }, []);

  const fetchEventDetails = async () => {
    try {
      const res = await getEventById(id);
      const data = res.data.event;
      // Format the date properly for input type="date" (YYYY-MM-DD)
      const formattedDate = data.date ? new Date(data.date).toISOString().split("T")[0] : "";
      setForm({
        title: data.title || "",
        description: data.description || "",
        category: data.category || "",
        venue: data.venue || "",
        date: formattedDate,
        seats: data.seats || "",
        image: data.image || "",
      });
    } catch (err) {
      toast.error("Failed to load event details");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateEvent(id, form);
      toast.success("Event Updated Successfully 🎉");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update event");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex bg-[#050816] min-h-screen">
      <Sidebar />
      <div className="flex-1 p-6 md:p-12 overflow-y-auto max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-black text-white">Edit Event</h1>
          <p className="text-gray-400 mt-2">Modify the details of your event below.</p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading details...</div>
        ) : (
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
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full p-3.5 rounded-xl bg-black/40 border border-white/10 text-white outline-none focus:border-indigo-500 transition"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-300">Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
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
                  value={form.venue}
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
                  value={form.date}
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
                  value={form.seats}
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
                  value={form.image}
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
                value={form.description}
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
                disabled={saving}
                className="w-1/2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-3.5 rounded-xl font-semibold shadow-lg shadow-indigo-500/25 transition duration-300"
              >
                {saving ? "Saving Changes..." : "Save Changes"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditEvent;