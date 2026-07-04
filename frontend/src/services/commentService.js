import api from "./api";

const token = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

const getComments = async (taskId) => {
  const response = await api.get(`/comments/${taskId}`, token());
  return response.data;
};

const createComment = async (commentData) => {
  const response = await api.post("/comments", commentData, token());
  return response.data;
};

const updateComment = async (id, commentData) => {
  const response = await api.put(`/comments/${id}`, commentData, token());
  return response.data;
};

const deleteComment = async (id) => {
  const response = await api.delete(`/comments/${id}`, token());
  return response.data;
};

export {
  getComments,
  createComment,
  updateComment,
  deleteComment,
};