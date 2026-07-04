import api from "./api";

export const getMembers = async (projectId) => {
  const token = localStorage.getItem("token");

  const response = await api.get(`/project-members/${projectId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const addMember = async (memberData) => {
  const token = localStorage.getItem("token");

  const response = await api.post("/project-members", memberData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const removeMember = async (id) => {
  const token = localStorage.getItem("token");

  const response = await api.delete(`/project-members/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};