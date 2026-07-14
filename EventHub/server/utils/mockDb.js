const mongoose = require("mongoose");
const User = require("../models/User");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

let users = [];
let events = [];
let registrations = [];

// Seed database with mock events and users
const seedData = () => {
  // Let's seed an organizer and a regular user
  const mockOrganizer = {
    _id: "60d5f84f5a5b44598e38aa01",
    name: "Alex Organizer",
    email: "organizer@eventhub.com",
    password: "$2a$10$xyzplaceholderforpassword", // bcrypt dummy
    role: "organizer",
    createdAt: new Date(),
    updatedAt: new Date()
  };
  const mockUser = {
    _id: "60d5f84f5a5b44598e38aa02",
    name: "John User",
    email: "user@eventhub.com",
    password: "$2a$10$xyzplaceholderforpassword",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date()
  };
  users.push(mockOrganizer, mockUser);

  // Seed default events
  const defaultEvents = [
    {
      _id: "60d5f84f5a5b44598e38aa11",
      title: "Global Tech Hackathon 2026",
      description: "Join developers worldwide for a 48-hour build-a-thon. Great prizes, expert mentors, and amazing networking opportunities for all technology enthusiasts.",
      category: "Hackathon",
      venue: "Silicon Valley Convention Center & Virtual",
      date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
      seats: 120,
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200",
      organizer: mockOrganizer._id,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: "60d5f84f5a5b44598e38aa12",
      title: "React & Next.js Advanced Workshop",
      description: "A deep dive into React Server Components, server actions, dynamic caching, and routing patterns. Perfect for intermediate and advanced developers.",
      category: "Workshop",
      venue: "Tech Hub London & Live Stream",
      date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
      seats: 5,
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200",
      organizer: mockOrganizer._id,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      _id: "60d5f84f5a5b44598e38aa13",
      title: "AI & Innovation Summit 2026",
      description: "Leading experts discuss generative AI, agents, machine learning infrastructure, and the future of work. Panel discussions and interactive exhibitions.",
      category: "Conference",
      venue: "Grand Hyatt Tokyo",
      date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      seats: 500,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
      organizer: mockOrganizer._id,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];
  events.push(...defaultEvents);

  // Seed one registration
  registrations.push({
    _id: "60d5f84f5a5b44598e38aa21",
    user: mockUser._id,
    event: defaultEvents[0]._id,
    status: "Registered",
    createdAt: new Date(),
    updatedAt: new Date()
  });
};

class MockQuery {
  constructor(data) {
    this.data = data;
  }
  populate(path, select) {
    const populateItem = (item) => {
      if (!item) return;
      if (path === "organizer" || path === "user") {
        const userId = item.organizer || item.user;
        const found = users.find(u => u._id.toString() === userId?.toString());
        if (found) {
          const userCopy = { ...found };
          if (select) {
            const fields = select.split(" ");
            const filtered = {};
            fields.forEach(f => filtered[f] = userCopy[f]);
            filtered._id = userCopy._id;
            if (item.organizer) item.organizer = filtered;
            else item.user = filtered;
          } else {
            if (item.organizer) item.organizer = userCopy;
            else item.user = userCopy;
          }
        }
      }
      if (path === "event") {
        const eventId = item.event;
        const found = events.find(e => e._id.toString() === eventId?.toString());
        if (found) {
          item.event = { ...found };
        }
      }
    };

    if (Array.isArray(this.data)) {
      this.data.forEach(populateItem);
    } else {
      populateItem(this.data);
    }
    return this;
  }

  then(onfulfilled, onrejected) {
    return Promise.resolve(this.data).then(onfulfilled, onrejected);
  }
}

const generateId = () => new mongoose.Types.ObjectId().toString();

const enableMockDb = () => {
  seedData();
  console.log("🚀 Mongoose models successfully patched for Mock Mode! Database is fully in-memory.");

  // Patch USER
  User.findOne = async function(query) {
    const email = query.email;
    const found = users.find(u => u.email === email);
    return found ? { ...found } : null;
  };
  User.create = async function(data) {
    const newUser = {
      _id: generateId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    users.push(newUser);
    return newUser;
  };

  // Patch EVENT
  Event.create = async function(data) {
    const newEvent = {
      _id: generateId(),
      ...data,
      seats: Number(data.seats),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    events.push(newEvent);
    return newEvent;
  };
  Event.find = function(query) {
    let result = [...events];
    if (query && query.organizer) {
      result = result.filter(e => e.organizer.toString() === query.organizer.toString());
    }
    return new MockQuery(result);
  };
  Event.findById = function(id) {
    const found = events.find(e => e._id.toString() === id.toString());
    if (!found) return new MockQuery(null);
    const doc = {
      ...found,
      deleteOne: async function() {
        events = events.filter(e => e._id.toString() !== id.toString());
        registrations = registrations.filter(r => r.event.toString() !== id.toString());
        return { deletedCount: 1 };
      },
      save: async function() {
        const idx = events.findIndex(e => e._id.toString() === id.toString());
        if (idx !== -1) {
          events[idx] = { ...this, updatedAt: new Date() };
        }
        return this;
      }
    };
    return new MockQuery(doc);
  };
  Event.findByIdAndUpdate = async function(id, update, options) {
    const idx = events.findIndex(e => e._id.toString() === id.toString());
    if (idx === -1) return null;
    events[idx] = {
      ...events[idx],
      ...update,
      updatedAt: new Date()
    };
    return events[idx];
  };

  // Patch REGISTRATION
  Registration.findOne = async function(query) {
    const { user, event, status } = query;
    const found = registrations.find(r => 
      r.user.toString() === user.toString() &&
      r.event.toString() === event.toString() &&
      r.status === status
    );
    return found ? { ...found } : null;
  };
  Registration.create = async function(data) {
    const newReg = {
      _id: generateId(),
      ...data,
      status: "Registered",
      createdAt: new Date(),
      updatedAt: new Date()
    };
    registrations.push(newReg);
    return newReg;
  };
  Registration.find = function(query) {
    let result = [...registrations];
    if (query && query.user) {
      result = result.filter(r => r.user.toString() === query.user.toString());
    }
    // Handle both direct event match and $in array operator
    if (query && query.event) {
      if (query.event.$in) {
        const ids = query.event.$in.map(id => id.toString());
        result = result.filter(r => ids.includes(r.event.toString()));
      } else {
        result = result.filter(r => r.event.toString() === query.event.toString());
      }
    }
    if (query && query.status) {
      result = result.filter(r => r.status === query.status);
    }
    return new MockQuery(result);
  };
  Registration.findById = function(id) {
    const found = registrations.find(r => r._id.toString() === id.toString());
    if (!found) return new MockQuery(null);
    // Create a mutable proxy object so save() persists all mutations
    const docRef = { ...found };
    docRef.save = async function() {
      const idx = registrations.findIndex(r => r._id.toString() === id.toString());
      if (idx !== -1) {
        registrations[idx] = { ...docRef, updatedAt: new Date() };
      }
      return docRef;
    };
    return new MockQuery(docRef);
  };
};

module.exports = {
  enableMockDb,
  getUsers: () => users,
  getEvents: () => events,
  getRegistrations: () => registrations
};
