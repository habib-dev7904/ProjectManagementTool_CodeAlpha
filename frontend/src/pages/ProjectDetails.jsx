import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getProject } from "../services/projectService";
import { getTasks } from "../services/taskService";

import CreateTaskForm from "../components/CreateTaskForm";
import TaskCard from "../components/TaskCard";
import AddMemberForm from "../components/AddMemberForm";
import MemberList from "../components/MemberList";

import socket from "../services/socket";
import Footer from "../components/Footer";

function ProjectDetails() {
  const { id } = useParams();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProject = async () => {
    try {
      const data = await getProject(id);
      setProject(data.project);
    } catch (err) {
      console.error(err);
      setError("Failed to load project.");
    }
  };

  const fetchTasks = async () => {
    try {
      const data = await getTasks(id);
      setTasks(data.tasks || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchProject();
      await fetchTasks();
      setLoading(false);
    };

    loadData();
  }, [id]);

  useEffect(() => {
    socket.on("taskCreated", (task) => {
      if (task.projectId == id) {
        setTasks((prev) => [task, ...prev]);
      }
    });

    socket.on("taskUpdated", (task) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === task.id ? task : t))
      );
    });

    socket.on("taskDeleted", ({ id: taskId }) => {
      setTasks((prev) =>
        prev.filter((task) => task.id !== taskId)
      );
    });

    return () => {
      socket.off("taskCreated");
      socket.off("taskUpdated");
      socket.off("taskDeleted");
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-600 text-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* Back Button */}

        <Link
          to="/projects"
          className="inline-block text-blue-600 hover:text-blue-700 font-semibold mb-5"
        >
          ← Back to Projects
        </Link>

        {/* Project Header */}

        <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-8">

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
            {project?.title}
          </h1>

          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            {project?.description}
          </p>

        </div>

        {/* Members */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

          <AddMemberForm
            projectId={id}
          />

          <MemberList
            projectId={id}
          />

        </div>

        {/* Create Task */}

        <div className="mt-8">

          <CreateTaskForm
            projectId={id}
            onTaskCreated={fetchTasks}
          />

        </div>

        {/* Tasks */}

        <div className="mt-10">

          <h2 className="text-2xl sm:text-3xl font-bold mb-6">
            📋 Tasks
          </h2>

          {tasks.length === 0 ? (

            <div className="bg-white rounded-xl shadow p-8 text-center text-gray-500">
              No tasks found.
            </div>

          ) : (

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

              {tasks.map((task) => (

                <TaskCard
                  key={task.id}
                  task={task}
                />

              ))}

            </div>

          )}

        </div>

      </div>

      <Footer />

    </div>
  );
}

export default ProjectDetails;