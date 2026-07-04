import { useEffect, useState } from "react";
import { createTask } from "../services/taskService";
import { getMembers } from "../services/projectMemberService";

function CreateTaskForm({ projectId, onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [userId, setUserId] = useState("");

  const [members, setMembers] = useState([]);

  const [loadingMembers, setLoadingMembers] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ===========================
  // LOAD MEMBERS
  // ===========================
  useEffect(() => {
    loadMembers();
  }, [projectId]);

  const loadMembers = async () => {
    try {
      setLoadingMembers(true);

      const data = await getMembers(projectId);

      console.log("========== MEMBERS ==========");
      console.log("Project:", projectId);
      console.log(data);
      console.log("=============================");

      setMembers(data.members || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load project members.");
    } finally {
      setLoadingMembers(false);
    }
  };

  // ===========================
  // CREATE TASK
  // ===========================
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setLoading(true);

      await createTask({
        title,
        description,
        projectId,
        userId: userId || null,
      });

      setSuccess("✅ Task created successfully.");

      setTitle("");
      setDescription("");
      setUserId("");

      if (onTaskCreated) {
        onTaskCreated();
      }
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Failed to create task."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-xl rounded-xl p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Create New Task
      </h2>

      {error && (
        <div className="bg-red-100 text-red-700 rounded p-3 mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 text-green-700 rounded p-3 mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="mb-5">

          <label className="block font-semibold mb-2">
            Task Title
          </label>

          <input
            type="text"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

        </div>

        <div className="mb-5">

          <label className="block font-semibold mb-2">
            Description
          </label>

          <textarea
            rows="5"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

        </div>

        <div className="mb-6">

          <label className="block font-semibold mb-2">
            Assign To
          </label>

          <select
            className="w-full border rounded-lg p-3"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            disabled={loadingMembers}
          >
            <option value="">
              -- Unassigned --
            </option>

            {members.map((member) => (
              <option
                key={member.id}
                value={member.userId}
              >
                {member.role === "owner"
                  ? `👑 ${member.User?.name} (Owner)`
                  : member.User?.name}
              </option>
            ))}
          </select>

          {loadingMembers && (
            <p className="text-gray-500 mt-2">
              Loading members...
            </p>
          )}

          {!loadingMembers && members.length === 0 && (
            <p className="text-red-500 mt-2">
              No project members found.
            </p>
          )}

        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold text-white transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Creating..." : "Create Task"}
        </button>

      </form>

    </div>
  );
}

export default CreateTaskForm;