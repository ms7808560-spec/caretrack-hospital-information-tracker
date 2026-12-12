import React, { useState, useEffect } from "react";
import {
  FiPlus,
  FiSearch,
  FiEye,
  FiX,
  FiTrash2,
  FiEdit2,
} from "react-icons/fi";

const Patients = () => {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingPatientId, setEditingPatientId] = useState(null);

  // Load Patients from LocalStorage
  const [patients, setPatients] = useState(() => {
    try {
      const savedPatients = localStorage.getItem("patients");

      return savedPatients !== null
        ? JSON.parse(savedPatients)
        : [
            {
              id: 1,
              name: "Ali Ahmed",
              age: 25,
              gender: "Male",
              phone: "03001234567",
              department: "Cardiology",
              status: "Admitted",
            },
            {
              id: 2,
              name: "Sara Khan",
              age: 30,
              gender: "Female",
              phone: "03011234567",
              department: "Neurology",
              status: "Discharged",
            },
            {
              id: 3,
              name: "Usman Malik",
              age: 42,
              gender: "Male",
              phone: "03021234567",
              department: "Orthopedic",
              status: "Admitted",
            },
            {
              id: 4,
              name: "Ayesha Noor",
              age: 28,
              gender: "Female",
              phone: "03031234567",
              department: "Dental",
              status: "Pending",
            },
          ];
    } catch (error) {
      console.error("Error loading patients:", error);
      return [];
    }
  });

  // Save Patients to LocalStorage
  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const initialFormData = {
    name: "",
    age: "",
    gender: "",
    phone: "",
    department: "",
    status: "Pending",
  };

  const [formData, setFormData] = useState(initialFormData);

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or Update Patient
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingPatientId !== null) {
      setPatients(
        patients.map((patient) =>
          patient.id === editingPatientId
            ? { ...patient, ...formData }
            : patient,
        ),
      );
    } else {
      const newPatient = {
        id: Math.max(0, ...patients.map((p) => p.id)) + 1,
        ...formData,
      };

      setPatients([...patients, newPatient]);
    }

    setFormData(initialFormData);
    setEditingPatientId(null);
    setShowForm(false);
  };

  // Search Patients
  const filteredPatients = patients.filter((patient) => {
    return (
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm) ||
      patient.department.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Delete Patient
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this patient?",
    );

    if (confirmDelete) {
      setPatients(patients.filter((patient) => patient.id !== id));
    }
  };

  // Edit Patient
  const handleEdit = (patient) => {
    setFormData({
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      phone: patient.phone,
      department: patient.department,
      status: patient.status,
    });

    setEditingPatientId(patient.id);
    setShowForm(true);
  };

  // Close Form
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingPatientId(null);
    setFormData(initialFormData);
  };

  return (
    <div className="patients-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Patients Management</h2>
          <p>Manage and view all hospital patients</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={() => {
            handleCloseForm();
            setShowForm(true);
          }}
        >
          <FiPlus /> Add Patient
        </button>
      </div>

      {showForm && (
        <div className="patient-form-card">
          <div className="d-flex justify-content-between mb-4">
            <h4>
              {editingPatientId !== null ? "Edit Patient" : "Add New Patient"}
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
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Age</label>
                <input
                  type="number"
                  className="form-control"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label>Gender</label>
                <select
                  className="form-select"
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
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
                <label>Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Admitted">Admitted</option>
                  <option value="Discharged">Discharged</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary mt-4">
              {editingPatientId !== null ? "Update Patient" : "Save Patient"}
            </button>
          </form>
        </div>
      )}

      <div className="patients-table-card">
        <div className="patients-search">
          <FiSearch />
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>ID</th>
                <th>Patient Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Department</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>#{patient.id}</td>
                  <td>{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.department}</td>

                  <td>
                    <span
                      className={`status-badge ${patient.status.toLowerCase()}`}
                    >
                      {patient.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="view-btn"
                      onClick={() => handleEdit(patient)}
                      title="Edit Patient"
                    >
                      <FiEdit2 />
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(patient.id)}
                      title="Delete Patient"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPatients.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-4">
                    No patients found.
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

export default Patients;
