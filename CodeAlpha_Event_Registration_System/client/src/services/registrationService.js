import api from "./api";

export const registerEvent = (eventId) =>
  api.post("/registrations", {
    eventId,
  });

export const getMyRegistrations = () =>
  api.get("/registrations/my");

export const cancelRegistration = (id) =>
  api.delete(`/registrations/${id}`);