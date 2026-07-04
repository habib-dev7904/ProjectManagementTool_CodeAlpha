import { useState } from "react";
import { addMember } from "../services/projectMemberService";

function AddMemberForm({ projectId }) {
  const [userId, setUserId] = useState("");
  const [role, setRole] = useState("member");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    if (!userId.trim()) {
      setError("Please enter a user ID.");
      return;
    }

    try {
      setLoading(true);

      await addMember({
        projectId,
        userId: Number(userId),
        role,
      });

      setSuccess("Member added successfully.");

      setUserId("");
      setRole("member");
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Failed to add member."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">
        Add Project Member
      </h2>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-100 text-green-700 p-3 rounded mb-4">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit}>

        <div className="mb-4">

          <label className="block font-semibold mb-2">
            User ID
          </label>

          <input
            type="number"
            className="w-full border rounded-lg p-3"
            placeholder="Enter user ID..."
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />

        </div>

        <div className="mb-6">

          <label className="block font-semibold mb-2">
            Role
          </label>

          <select
            className="w-full border rounded-lg p-3"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="member">
              Member
            </option>

            <option value="owner">
              Owner
            </option>

          </select>

        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg text-white font-semibold ${
            loading
              ? "bg-gray-500"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Adding..." : "Add Member"}
        </button>

      </form>

    </div>
  );
}

export default AddMemberForm;