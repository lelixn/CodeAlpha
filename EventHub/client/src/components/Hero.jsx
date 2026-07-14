import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-5 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-[20%] left-[15%] w-[40vw] h-[40vw] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[10%] w-[35vw] h-[35vw] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[20vw] h-[20vw] bg-fuchsia-600/8 rounded-full blur-[80px] pointer-events-none" />

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-semibold px-4 py-2 rounded-full mb-8"
      >
        <Sparkles size={15} className="text-indigo-400" />
        Discover events happening near you
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
      </motion.div>

      {/* Main headline */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="text-6xl md:text-8xl font-black tracking-tight leading-[1.05] max-w-5xl"
      >
        Discover{" "}
        <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
          Amazing
        </span>
        <br />
        Events
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-gray-400 mt-6 max-w-xl text-lg leading-relaxed"
      >
        Join workshops, hackathons, conferences and meetups.
        Connect with builders and innovators from around the world.
      </motion.p>

      {/* Event type tags */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.5 }}
        className="flex flex-wrap justify-center gap-2 mt-8"
      >
        {["Hackathons", "Workshops", "Conferences", "Meetups"].map((tag) => (
          <span
            key={tag}
            className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300"
          >
            {tag}
          </span>
        ))}
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.5 }}
        className="flex flex-col sm:flex-row gap-4 mt-10"
      >
        <Link
          to="/events"
          className="group inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-500/30 transition duration-300 hover:scale-[1.03] active:scale-95"
        >
          Explore Events
          <ArrowRight size={20} className="group-hover:translate-x-1 transition" />
        </Link>

        <Link
          to="/register"
          className="inline-flex items-center gap-2 border border-white/15 hover:border-indigo-400/50 hover:bg-white/5 text-white px-8 py-4 rounded-2xl font-bold text-lg transition duration-300 hover:scale-[1.02] active:scale-95"
        >
          <Zap size={20} className="text-indigo-400" />
          Become Organizer
        </Link>
      </motion.div>

      {/* Floating stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        className="flex flex-wrap justify-center gap-8 mt-20 text-center"
      >
        {[
          { number: "500+", label: "Events Hosted" },
          { number: "12K+", label: "Attendees" },
          { number: "200+", label: "Organizers" },
        ].map(({ number, label }) => (
          <div key={label} className="space-y-1">
            <p className="text-3xl font-black bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              {number}
            </p>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest">
              {label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
};

export default Hero;