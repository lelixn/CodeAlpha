import api from "./api";

export const getAllEvents = () => api.get("/events");

export const getEvent = (id) =>
  api.get(`/events/${id}`);

export const getEventById = (id) =>
  api.get(`/events/${id}`);

export const createEvent = (data) =>
  api.post("/events", data);

export const updateEvent = (id, data) =>
  api.put(`/events/${id}`, data);

export const deleteEvent = (id) =>
  api.delete(`/events/${id}`);

export const getOrganizerStats = () =>
  api.get("/events/organizer/stats");