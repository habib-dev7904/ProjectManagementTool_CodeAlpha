import { useState } from "react";
import { deleteTask, updateTask } from "../services/taskService";

function TaskCard({ task }) {
  const [status, setStatus] = useState(task.status);
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (e) => {
    try {
      const newStatus = e.target.value;

      setStatus(newStatus);
      setLoading(true);

      await updateTask(task.id, {
        status: newStatus,
      });
    } catch (err) {
      console.error(err);
      alert("Failed to update task.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const ok = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!ok) return;

    try {
      await deleteTask(task.id);
    } catch (err) {
      console.error(err);
      alert("Failed to delete task.");
    }
  };

  const badgeColor = () => {
    switch (status) {
      case "todo":
        return "bg-gray-200 text-gray-700";

      case "in-progress":
        return "bg-yellow-200 text-yellow-800";

      case "review":
        return "bg-purple-200 text-purple-800";

      case "completed":
        return "bg-green-200 text-green-800";

      default:
        return "bg-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">

      <div className="flex justify-between items-start">

        <h3 className="text-xl font-bold">
          {task.title}
        </h3>

        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${badgeColor()}`}
        >
          {status}
        </span>

      </div>

      <p className="text-gray-600 mt-3">
        {task.description || "No description"}
      </p>

      <div className="mt-5">

        <p className="font-semibold">
          Assigned To
        </p>

        <p className="text-blue-600">
          {task.User
            ? `${task.User.name} (${task.User.email})`
            : "Unassigned"}
        </p>

      </div>

      <div className="mt-5">

        <label className="font-semibold block mb-2">
          Status
        </label>

        <select
          value={status}
          onChange={handleStatusChange}
          disabled={loading}
          className="w-full border rounded-lg p-2"
        >
          <option value="todo">
            Todo
          </option>

          <option value="in-progress">
            In Progress
          </option>

          <option value="review">
            Review
          </option>

          <option value="completed">
            Completed
          </option>

        </select>

      </div>

      <button
        onClick={handleDelete}
        className="mt-6 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
      >
        Delete Task
      </button>

    </div>
  );
}

export default TaskCard;