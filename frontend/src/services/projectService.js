import api from "./api";

const getProjects = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/projects", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const createProject = async (projectData) => {
  const token = localStorage.getItem("token");

  const response = await api.post("/projects", projectData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const getProject = async (id) => {
  const token = localStorage.getItem("token");

  const response = await api.get(`/projects/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const updateProject = async (id, projectData) => {
  const token = localStorage.getItem("token");

  const response = await api.put(`/projects/${id}`, projectData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

const deleteProject = async (id) => {
  const token = localStorage.getItem("token");

  const response = await api.delete(`/projects/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export {
  getProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject,
};