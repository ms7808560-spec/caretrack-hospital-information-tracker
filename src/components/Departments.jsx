import React, { useState, useEffect } from "react";
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX } from "react-icons/fi";

const Departments = () => {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editId, setEditId] = useState(null);

  const [departments, setDepartments] = useState(() => {
    const savedDepartments = localStorage.getItem("departments");

    if (savedDepartments) {
      try {
        return JSON.parse(savedDepartments);
      } catch (error) {
        return [];
      }
    }

    return [
      {
        id: 1,
        name: "Cardiology",
        head: "Dr. Ahmed Khan",
        location: "Block A",
        beds: 20,
      },
      {
        id: 2,
        name: "Neurology",
        head: "Dr. Sara Malik",
        location: "Block B",
        beds: 15,
      },
      {
        id: 3,
        name: "Orthopedic",
        head: "Dr. Usman Ali",
        location: "Block C",
        beds: 25,
      },
      {
        id: 4,
        name: "Dental",
        head: "Dr. Ayesha Noor",
        location: "Block D",
        beds: 10,
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem("departments", JSON.stringify(departments));
  }, [departments]);

  const initialFormData = {
    name: "",
    head: "",
    location: "",
    beds: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setDepartments(
        departments.map((department) =>
          department.id === editId
            ? { ...formData, id: editId, beds: Number(formData.beds) }
            : department,
        ),
      );
    } else {
      const newDepartment = {
        ...formData,
        id: Date.now(),
        beds: Number(formData.beds),
      };

      setDepartments([...departments, newDepartment]);
    }

    handleCloseForm();
  };

  const handleEdit = (department) => {
    setFormData({
      name: department.name,
      head: department.head,
      location: department.location,
      beds: department.beds,
    });

    setEditId(department.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      setDepartments(departments.filter((department) => department.id !== id));
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditId(null);
    setFormData(initialFormData);
  };

  const filteredDepartments = departments.filter((department) =>
    `${department.name} ${department.head} ${department.location}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="patients-page">
      <div className="dashboard-heading">
        <div>
          <h1>Departments</h1>
          <p>Manage hospital departments</p>
        </div>

        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <FiPlus /> Add Department
        </button>
      </div>

      {showForm && (
        <div className="patient-form-card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>{editId !== null ? "Edit Department" : "Add Department"}</h4>

            <button className="close-form-btn" onClick={handleCloseForm}>
              <FiX />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Department Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter department name"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Department Head</label>
                <input
                  type="text"
                  name="head"
                  className="form-control"
                  value={formData.head}
                  onChange={handleChange}
                  placeholder="Enter doctor name"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Enter location"
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">Total Beds</label>
                <input
                  type="number"
                  name="beds"
                  className="form-control"
                  value={formData.beds}
                  onChange={handleChange}
                  placeholder="Enter total beds"
                  min="0"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-3">
              {editId !== null ? "Update Department" : "Save Department"}
            </button>
          </form>
        </div>
      )}

      <div className="patients-table-card mt-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
          <h4>All Departments</h4>

          <div className="patients-search">
            <FiSearch />
            <input
              type="text"
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Department</th>
                <th>Department Head</th>
                <th>Location</th>
                <th>Total Beds</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDepartments.length > 0 ? (
                filteredDepartments.map((department) => (
                  <tr key={department.id}>
                    <td>{department.name}</td>
                    <td>{department.head}</td>
                    <td>{department.location}</td>
                    <td>{department.beds}</td>
                    <td>
                      <button
                        className="view-btn"
                        onClick={() => handleEdit(department)}
                      >
                        <FiEdit2 />
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(department.id)}
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No departments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Departments;
