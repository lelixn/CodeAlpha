import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authService";
import toast from "react-hot-toast";
import { User, Mail, Lock, UserPlus, Shield } from "lucide-react";
import { motion } from "framer-motion";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registerUser(form);
      toast.success("Account Created Successfully! 🎉 Please login.");
      navigate("/login");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#050816] px-5 relative overflow-hidden">
      {/* Glow backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl space-y-5 shadow-2xl"
        >
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-black text-white tracking-tight">
              Create Account
            </h1>
            <p className="text-gray-400 text-sm">
              Join EventHub and explore amazing events.
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5 relative">
              <label className="text-xs font-semibold text-gray-300">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-3.5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="e.g. John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-black/45 border border-white/10 text-white outline-none focus:border-indigo-500 transition text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5 relative">
              <label className="text-xs font-semibold text-gray-300">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-3.5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="name@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-black/45 border border-white/10 text-white outline-none focus:border-indigo-500 transition text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5 relative">
              <label className="text-xs font-semibold text-gray-300">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-3.5 text-gray-400" />
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-black/45 border border-white/10 text-white outline-none focus:border-indigo-500 transition text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5 relative">
              <label className="text-xs font-semibold text-gray-300">Account Type</label>
              <div className="relative">
                <Shield size={18} className="absolute left-4 top-3.5 text-gray-400" />
                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-black/45 border border-white/10 text-white outline-none focus:border-indigo-500 transition text-sm appearance-none"
                >
                  <option value="user" className="text-black">Standard Attendee</option>
                  <option value="organizer" className="text-black">Event Organizer</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 disabled:opacity-50 text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 transition hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            {loading ? (
              "Creating Account..."
            ) : (
              <>
                <UserPlus size={18} />
                Register
              </>
            )}
          </button>

          <p className="text-center text-sm text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-indigo-400 hover:text-indigo-300 font-semibold"
            >
              Login
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;