import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAllLocations,
  createLocation,
  updateLocation,
  deleteLocation,
  getParentOptions,
  getLocationTypes,
} from "../api/location";

function Locations() {
  const [locations, setLocations] = useState([]);
  const [types, setTypes] = useState([]);
  const [form, setForm] = useState({ name: "", type: "PROVINCE", parentId: "" });
  const [parentOptions, setParentOptions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchLocations = async () => {
    try {
      const res = await getAllLocations();
      setLocations(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchTypes = async () => {
    try {
      const res = await getLocationTypes();
      setTypes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLocations();
    fetchTypes();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'type') {
      setForm(f => ({ ...f, [name]: value, parentId: value === 'PROVINCE' ? '' : f.parentId }));
      if (value === 'PROVINCE') {
        setParentOptions([]);
      } else {
        getParentOptions(value)
          .then((res) => setParentOptions(res.data))
          .catch(console.error);
      }
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { name: form.name, type: form.type };
      if (form.parentId) data.parent = { id: form.parentId };
      if (editingId) {
        await updateLocation(editingId, data);
        setMessage("Location updated");
      } else {
        await createLocation(data);
        setMessage("Location created");
      }
      setForm({ name: "", type: "PROVINCE", parentId: "" });
      setEditingId(null);
      fetchLocations();
    } catch (err) {
      setMessage(err.response?.data || "Error");
    }
  };

  const handleEdit = (loc) => {
    setEditingId(loc.id);
    setForm({
      name: loc.name,
      type: loc.type,
      parentId: loc.parent?.id || "",
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this location? Children must be deleted first.")) {
      try {
        await deleteLocation(id);
        fetchLocations();
        setMessage("Deleted");
      } catch (err) {
        setMessage(err.response?.data || "Delete failed");
      }
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Location Management</h1>
        <Link to="/users" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Back to Users
        </Link>
      </div>

      {message && <div className="mb-4 p-2 bg-gray-100 rounded">{message}</div>}

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="input"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Type</label>
          <select name="type" value={form.type} onChange={handleChange} className="input">
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        {form.type !== "PROVINCE" && (
          <div>
            <label className="block text-sm font-medium">
              Parent ({form.type === "DISTRICT" ? "Province" : form.type === "SECTOR" ? "District" : form.type === "CELL" ? "Sector" : "Cell"})
            </label>
            <select
              name="parentId"
              value={form.parentId}
              onChange={handleChange}
              className="input"
              required
            >
              <option value="">Select parent</option>
              {parentOptions.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.type})
                </option>
              ))}
            </select>
          </div>
        )}
        <button type="submit" className="btn bg-blue-600 text-white">
          {editingId ? "Update" : "Create"}
        </button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm({ name: "", type: "PROVINCE", parentId: "" });
            }}
            className="btn bg-gray-400 text-white"
          >
            Cancel
          </button>
        )}
      </form>

      <table className="w-full border-collapse border">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Type</th>
            <th className="p-2 border">Parent</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {locations.map((loc) => (
            <tr key={loc.id}>
              <td className="p-2 border">{loc.name}</td>
              <td className="p-2 border">{loc.type}</td>
              <td className="p-2 border">{loc.parent?.name || "—"}</td>
              <td className="p-2 border">
                <button
                  onClick={() => handleEdit(loc)}
                  className="bg-yellow-500 text-white px-2 py-1 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(loc.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Locations;