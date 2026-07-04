import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = {
    name: "Habib Mohammed",
    email: "habib@example.com",
    role: "Project Manager",
    joined: "July 2026",
    projects: 5,
    tasksCompleted: 18,
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleEditProfile = () => {
    alert("Edit Profile feature coming soon.");
  };

  const handleChangePassword = () => {
    alert("Change Password feature coming soon.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-bold text-blue-700">
            My Profile
          </h1>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gray-700 text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            ← Dashboard
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <div className="w-32 h-32 rounded-full bg-blue-600 text-white flex items-center justify-center text-5xl font-bold shadow-lg">
              {user.name.charAt(0)}
            </div>

            <div className="flex-1">

              <h2 className="text-4xl font-bold text-gray-800">
                {user.name}
              </h2>

              <p className="text-gray-600 mt-3 text-lg">
                {user.email}
              </p>

              <p className="mt-3 text-gray-700">
                <span className="font-bold">
                  Role:
                </span>{" "}
                {user.role}
              </p>

              <p className="text-gray-700">
                <span className="font-bold">
                  Member Since:
                </span>{" "}
                {user.joined}
              </p>

            </div>

          </div>

        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="bg-white shadow-lg rounded-2xl p-8 text-center">

            <h3 className="text-gray-500 text-lg">
              Total Projects
            </h3>

            <p className="text-6xl font-bold text-blue-600 mt-3">
              {user.projects}
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-2xl p-8 text-center">

            <h3 className="text-gray-500 text-lg">
              Completed Tasks
            </h3>

            <p className="text-6xl font-bold text-green-600 mt-3">
              {user.tasksCompleted}
            </p>

          </div>

        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mt-8">

          <h2 className="text-2xl font-bold mb-6">
            Account Settings
          </h2>

          <div className="flex flex-wrap gap-4">

            <button
              onClick={handleEditProfile}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
            >
              Edit Profile
            </button>

            <button
              onClick={handleChangePassword}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg transition"
            >
              Change Password
            </button>

            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition"
            >
              Logout
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;