import api from "./api";

export const getExams = () => api.get("/exams");

export const getUpcomingExams = () => api.get("/exams/upcoming");

export const createExam = (data) => api.post("/exams", data);

export const updateExam = (id, data) =>
  api.put(`/exams/${id}`, data);

export const deleteExam = (id) =>
  api.delete(`/exams/${id}`);