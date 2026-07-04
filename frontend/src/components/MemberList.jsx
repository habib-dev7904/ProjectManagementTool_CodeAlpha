import { useEffect, useState } from "react";
import {
  getMembers,
  removeMember,
} from "../services/projectMemberService";

function MemberList({ projectId }) {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMembers = async () => {
    try {
      setLoading(true);

      const data = await getMembers(projectId);

      setMembers(data.members || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) {
      fetchMembers();
    }
  }, [projectId]);

  const handleRemove = async (id) => {
    if (id === "owner") {
      alert("Project owner cannot be removed.");
      return;
    }

    const ok = window.confirm(
      "Remove this member from the project?"
    );

    if (!ok) return;

    try {
      await removeMember(id);
      fetchMembers();
    } catch (err) {
      console.error(err);
      alert("Failed to remove member.");
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-6">
        Loading members...
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold mb-5">
        Project Members
      </h2>

      {members.length === 0 ? (
        <p className="text-gray-500">
          No members added.
        </p>
      ) : (
        members.map((member) => (
          <div
            key={member.id}
            className="flex justify-between items-center border rounded-lg p-4 mb-3"
          >
            <div>
              <h3 className="font-semibold">
                {member.User?.name}
              </h3>

              <p className="text-gray-500 text-sm">
                {member.User?.email}
              </p>

              <span
                className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                  member.role === "owner"
                    ? "bg-yellow-200 text-yellow-800"
                    : "bg-blue-200 text-blue-800"
                }`}
              >
                {member.role === "owner"
                  ? "👑 Owner"
                  : "👤 Member"}
              </span>
            </div>

            {member.role !== "owner" && (
              <button
                onClick={() => handleRemove(member.id)}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
              >
                Remove
              </button>
            )}
          </div>
        ))
      )}

    </div>
  );
}

export default MemberList;