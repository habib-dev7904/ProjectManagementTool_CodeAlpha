import api from "./api";

// ==============================
// GET TASKS FOR A PROJECT
// ==============================
export const getTasks = async (projectId) => {
  const token = localStorage.getItem("token");

  const response = await api.get(`/tasks/${projectId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// ==============================
// CREATE TASK
// ==============================
export const createTask = async (taskData) => {
  const token = localStorage.getItem("token");

  const response = await api.post("/tasks", taskData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// ==============================
// UPDATE TASK
// ==============================
export const updateTask = async (id, taskData) => {
  const token = localStorage.getItem("token");

  const response = await api.put(`/tasks/${id}`, taskData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

// ==============================
// DELETE TASK
// ==============================
export const deleteTask = async (id) => {
  const token = localStorage.getItem("token");

  const response = await api.delete(`/tasks/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};