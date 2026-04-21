import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../component/Button";
import { getAll, deleteUser, updateUser } from "../api/auth";
import { getAllLocations } from "../api/location";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [villages, setVillages] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({ fullname: "", email: "", password: "", locationId: "" });
  const [showModal, setShowModal] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  async function fetchUsers() {
    try {
      const res = await getAll();
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  }

  async function fetchVillages() {
    try {
      const res = await getAllLocations();
      const villagesOnly = res.data.filter((loc) => loc.type === "VILLAGE");
      setVillages(villagesOnly);
    } catch (error) {
      console.error("Error fetching villages:", error);
    }
  }

  useEffect(() => {
    fetchUsers();
    fetchVillages();
  }, []);

  function openEditModal(user) {
    setEditingUser(user);
    setEditForm({
      fullname: user.fullname,
      email: user.email,
      password: user.password,
      locationId: user.location?.id || "",
    });
    setShowModal(true);
  }

  function handleEditChange(e) {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  }

  async function handleUpdate(e) {
    e.preventDefault();
    try {
      const updatedData = {
        fullname: editForm.fullname,
        email: editForm.email,
        password: editForm.password,
        location: { id: editForm.locationId },
      };
      await updateUser(editingUser.id, updatedData);
      setShowModal(false);
      fetchUsers();
    } catch (error) {
      alert(error.response?.data || "Update failed");
    }
  }

  async function handleDelete(id) {
    try {
      await deleteUser(id);
      fetchUsers();
      setDeleteConfirmId(null);
    } catch (error) {
      alert(error.response?.data || "Delete failed");
    }
  }

  return (
    <div>
      <header className="flex justify-between items-center p-4 bg-gray-100">
        <h1 className="text-2xl font-bold">User Management</h1>
        <Link to="/locations" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Manage Locations
        </Link>
      </header>
      <div className="flex justify-center items-center min-h-screen">
        <table className="border divide-black p-2">
          <thead>
            <tr>
              <th className="th">Name</th>
              <th className="th">Email</th>
              <th className="th">Password</th>
              <th className="th">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td className="th">{user.fullname}</td>
                <td className="th">{user.email}</td>
                <td className="th">{user.password}</td>
                <td className="th">
                  <Button onClick={() => openEditModal(user)} title={"Edit"} bgColor={"bg-yellow-500"} />
                  <Button onClick={() => setDeleteConfirmId(user.id)} title={"Delete"} bgColor={"bg-red-500"} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              <input
                type="text"
                name="fullname"
                value={editForm.fullname}
                onChange={handleEditChange}
                placeholder="Full Name"
                className="input"
                required
              />
              <input
                type="email"
                name="email"
                value={editForm.email}
                onChange={handleEditChange}
                placeholder="Email"
                className="input"
                required
              />
              <input
                type="password"
                name="password"
                value={editForm.password}
                onChange={handleEditChange}
                placeholder="Password"
                className="input"
                required
              />
              <select
                name="locationId"
                value={editForm.locationId}
                onChange={handleEditChange}
                className="input"
                required
              >
                <option value="">Select Village</option>
                {villages.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-300 rounded">
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <p className="mb-4">Are you sure you want to delete this user?</p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setDeleteConfirmId(null)} className="px-4 py-2 bg-gray-300 rounded">
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteConfirmId)} className="px-4 py-2 bg-red-600 text-white rounded">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;