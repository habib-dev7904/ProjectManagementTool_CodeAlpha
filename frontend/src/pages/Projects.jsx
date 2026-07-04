import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectService";

import Footer from "../components/Footer";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await getProjects();
      setProjects(data.projects);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to load projects");
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();

    try {
      if (editingProject) {
        await updateProject(editingProject.id, {
          title,
          description,
        });
      } else {
        await createProject({
          title,
          description,
        });
      }

      fetchProjects();

      setShowModal(false);
      setEditingProject(null);
      setTitle("");
      setDescription("");
    } catch (error) {
      setError(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm("Delete this project?")) return;

    try {
      await deleteProject(id);
      fetchProjects();
    } catch (error) {
      setError(error.response?.data?.message || "Delete failed");
    }
  };

  const openCreateModal = () => {
    setEditingProject(null);
    setTitle("");
    setDescription("");
    setShowModal(true);
  };

  const openEditModal = (project) => {
    setEditingProject(project);
    setTitle(project.title);
    setDescription(project.description);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">

          <h1 className="text-3xl sm:text-4xl font-bold text-center sm:text-left">
            📁 Projects
          </h1>

          <button
            onClick={openCreateModal}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
          >
            + New Project
          </button>

        </div>

        {error && (
          <div className="bg-red-100 text-red-600 rounded-lg p-4 mb-6">
            {error}
          </div>
        )}

        {projects.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-10 text-center">
            <h2 className="text-gray-500 text-xl">
              No projects found.
            </h2>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {projects.map((project) => (

              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col"
              >

                <h2 className="text-2xl font-bold text-gray-800">
                  {project.title}
                </h2>

                <p className="text-gray-600 mt-3 flex-1">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">

                  <Link
                    to={`/projects/${project.id}`}
                    className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg"
                  >
                    View
                  </Link>

                  <button
                    onClick={() => openEditModal(project)}
                    className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteProject(project.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">

              <h2 className="text-2xl font-bold mb-6">

                {editingProject
                  ? "Edit Project"
                  : "Create New Project"}

              </h2>

              <form onSubmit={handleCreateProject}>

                <div className="mb-5">

                  <label className="font-semibold block mb-2">
                    Project Title
                  </label>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full border rounded-lg p-3"
                    required
                  />

                </div>

                <div className="mb-6">

                  <label className="font-semibold block mb-2">
                    Description
                  </label>

                  <textarea
                    rows="5"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border rounded-lg p-3"
                    required
                  />

                </div>

                <div className="flex flex-col sm:flex-row gap-3">

                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="w-full bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
                  >
                    {editingProject
                      ? "Update Project"
                      : "Create Project"}
                  </button>

                </div>

              </form>

            </div>

          </div>
        )}

      </div>

      <Footer />

    </div>
  );
}

export default Projects;