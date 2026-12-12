import React, { useState, useEffect } from "react";
import { FiPlus, FiSearch, FiEdit2, FiTrash2, FiX } from "react-icons/fi";

const Appointments = () => {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Load Appointments from LocalStorage
  const [appointments, setAppointments] = useState(() => {
    try {
      const savedAppointments = localStorage.getItem("appointments");

      return savedAppointments !== null
        ? JSON.parse(savedAppointments)
        : [
            {
              id: 1,
              patient: "Ali Ahmed",
              doctor: "Dr. Ahmed Khan",
              department: "Cardiology",
              date: "2026-12-12",
              time: "10:00",
              status: "Scheduled",
            },
            {
              id: 2,
              patient: "Sara Khan",
              doctor: "Dr. Sara Malik",
              department: "Neurology",
              date: "2026-12-12",
              time: "11:30",
              status: "Completed",
            },
            {
              id: 3,
              patient: "Usman Malik",
              doctor: "Dr. Usman Ali",
              department: "Orthopedic",
              date: "2026-12-13",
              time: "12:00",
              status: "Pending",
            },
            {
              id: 4,
              patient: "Ayesha Noor",
              doctor: "Dr. Ayesha Noor",
              department: "Dental",
              date: "2026-12-14",
              time: "14:00",
              status: "Cancelled",
            },
          ];
    } catch (error) {
      console.error("Error loading appointments:", error);
      return [];
    }
  });

  // Save Appointments to LocalStorage
  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const initialFormData = {
    patient: "",
    doctor: "",
    department: "",
    date: "",
    time: "",
    status: "Scheduled",
  };

  const [formData, setFormData] = useState(initialFormData);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or Update Appointment
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setAppointments(
        appointments.map((appointment) =>
          appointment.id === editingId
            ? { ...appointment, ...formData }
            : appointment,
        ),
      );
    } else {
      const newAppointment = {
        id: Math.max(0, ...appointments.map((a) => a.id)) + 1,
        ...formData,
      };

      setAppointments([...appointments, newAppointment]);
    }

    setFormData(initialFormData);
    setEditingId(null);
    setShowForm(false);
  };

  // Search Appointments
  const filteredAppointments = appointments.filter((appointment) => {
    return (
      appointment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Delete Appointment
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?",
    );

    if (confirmDelete) {
      setAppointments(
        appointments.filter((appointment) => appointment.id !== id),
      );
    }
  };

  // Edit Appointment
  const handleEdit = (appointment) => {
    setFormData({
      patient: appointment.patient,
      doctor: appointment.doctor,
      department: appointment.department,
      date: appointment.date,
      time: appointment.time,
      status: appointment.status,
    });

    setEditingId(appointment.id);
    setShowForm(true);
  };

  // Close Form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(initialFormData);
  };

  return (
    <div className="appointments-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Appointments Management</h2>
          <p>Manage and view all hospital appointments</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            handleCloseForm();
            setShowForm(true);
          }}
        >
          <FiPlus /> Add Appointment
        </button>
      </div>

      {showForm && (
        <div className="patient-form-card">
          <div className="d-flex justify-content-between mb-4">
            <h4>
              {editingId !== null ? "Edit Appointment" : "Add New Appointment"}
            </h4>

            <button className="close-form-btn" onClick={handleCloseForm}>
              <FiX />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <label>Patient Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="patient"
                  value={formData.patient}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Doctor Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="doctor"
                  value={formData.doctor}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Department</label>
                <select
                  className="form-select"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Department</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Orthopedic">Orthopedic</option>
                  <option value="Dental">Dental</option>
                </select>
              </div>

              <div className="col-md-6">
                <label>Appointment Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Appointment Time</label>
                <input
                  type="time"
                  className="form-control"
                  name="time"
                  value={formData.time}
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
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-4">
              {editingId !== null ? "Update Appointment" : "Save Appointment"}
            </button>
          </form>
        </div>
      )}

      <div className="patients-table-card">
        <div className="patients-search">
          <FiSearch />

          <input
            type="text"
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td>#{appointment.id}</td>
                  <td>{appointment.patient}</td>
                  <td>{appointment.doctor}</td>
                  <td>{appointment.department}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        appointment.status === "Completed"
                          ? "admitted"
                          : appointment.status === "Cancelled"
                            ? "discharged"
                            : "pending"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => handleEdit(appointment)}
                      title="Edit Appointment"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(appointment.id)}
                      title="Delete Appointment"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredAppointments.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-4">
                    No appointments found.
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

export default Appointments;
