import React, { useState, useEffect } from "react";
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX } from "react-icons/fi";

const Doctors = () => {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingDoctorId, setEditingDoctorId] = useState(null);

  // Load Doctors from LocalStorage
  const [doctors, setDoctors] = useState(() => {
    try {
      const savedDoctors = localStorage.getItem("doctors");

      return savedDoctors !== null
        ? JSON.parse(savedDoctors)
        : [
            {
              id: 1,
              name: "Dr. Ahmed Khan",
              specialization: "Cardiologist",
              phone: "03001234567",
              experience: "10 Years",
              status: "Available",
            },
            {
              id: 2,
              name: "Dr. Sara Malik",
              specialization: "Neurologist",
              phone: "03011234567",
              experience: "8 Years",
              status: "Available",
            },
            {
              id: 3,
              name: "Dr. Usman Ali",
              specialization: "Orthopedic",
              phone: "03021234567",
              experience: "12 Years",
              status: "Unavailable",
            },
            {
              id: 4,
              name: "Dr. Ayesha Noor",
              specialization: "Dentist",
              phone: "03031234567",
              experience: "5 Years",
              status: "Available",
            },
          ];
    } catch (error) {
      console.error("Error loading doctors:", error);
      return [];
    }
  });

  // Save Doctors to LocalStorage
  useEffect(() => {
    localStorage.setItem("doctors", JSON.stringify(doctors));
  }, [doctors]);

  const initialFormData = {
    name: "",
    specialization: "",
    phone: "",
    experience: "",
    status: "Available",
  };

  const [formData, setFormData] = useState(initialFormData);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or Update Doctor
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingDoctorId !== null) {
      setDoctors(
        doctors.map((doctor) =>
          doctor.id === editingDoctorId ? { ...doctor, ...formData } : doctor,
        ),
      );
    } else {
      const newDoctor = {
        id: Math.max(0, ...doctors.map((d) => d.id)) + 1,
        ...formData,
      };

      setDoctors([...doctors, newDoctor]);
    }

    setFormData(initialFormData);
    setEditingDoctorId(null);
    setShowForm(false);
  };

  // Search Doctors
  const filteredDoctors = doctors.filter((doctor) => {
    return (
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.phone.includes(searchTerm)
    );
  });

  // Delete Doctor
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?",
    );

    if (confirmDelete) {
      setDoctors(doctors.filter((doctor) => doctor.id !== id));
    }
  };

  // Edit Doctor
  const handleEdit = (doctor) => {
    setFormData({
      name: doctor.name,
      specialization: doctor.specialization,
      phone: doctor.phone,
      experience: doctor.experience,
      status: doctor.status,
    });

    setEditingDoctorId(doctor.id);
    setShowForm(true);
  };

  // Close Form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingDoctorId(null);
    setFormData(initialFormData);
  };

  return (
    <div className="doctors-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Doctors Management</h2>
          <p>Manage and view all hospital doctors</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            handleCloseForm();
            setShowForm(true);
          }}
        >
          <FiPlus /> Add Doctor
        </button>
      </div>

      {showForm && (
        <div className="patient-form-card">
          <div className="d-flex justify-content-between mb-4">
            <h4>
              {editingDoctorId !== null ? "Edit Doctor" : "Add New Doctor"}
            </h4>

            <button className="close-form-btn" onClick={handleCloseForm}>
              <FiX />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label>Doctor Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Specialization</label>
                <select
                  className="form-select"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Specialization</option>
                  <option value="Cardiologist">Cardiologist</option>
                  <option value="Neurologist">Neurologist</option>
                  <option value="Orthopedic">Orthopedic</option>
                  <option value="Dentist">Dentist</option>
                  <option value="Dermatologist">Dermatologist</option>
                  <option value="General Physician">General Physician</option>
                </select>
              </div>

              <div className="col-md-6">
                <label>Phone Number</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Experience</label>
                <input
                  type="text"
                  className="form-control"
                  name="experience"
                  placeholder="e.g. 5 Years"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Available">Available</option>
                  <option value="Unavailable">Unavailable</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-4">
              {editingDoctorId !== null ? "Update Doctor" : "Save Doctor"}
            </button>
          </form>
        </div>
      )}

      <div className="patients-table-card">
        <div className="patients-search">
          <FiSearch />

          <input
            type="text"
            placeholder="Search doctors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Doctor Name</th>
                <th>Specialization</th>
                <th>Phone</th>
                <th>Experience</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredDoctors.map((doctor) => (
                <tr key={doctor.id}>
                  <td>#{doctor.id}</td>
                  <td>{doctor.name}</td>
                  <td>{doctor.specialization}</td>
                  <td>{doctor.phone}</td>
                  <td>{doctor.experience}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        doctor.status === "Available" ? "admitted" : "pending"
                      }`}
                    >
                      {doctor.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => handleEdit(doctor)}
                      title="Edit Doctor"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(doctor.id)}
                      title="Delete Doctor"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredDoctors.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-4">
                    No doctors found.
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

export default Doctors;
