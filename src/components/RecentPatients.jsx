import React from "react";
import { FiEye } from "react-icons/fi";

const RecentPatients = () => {
  const patients = [
    {
      id: 1,
      name: "Ali Ahmed",
      age: 25,
      gender: "Male",
      department: "Cardiology",
      status: "Admitted",
    },
    {
      id: 2,
      name: "Sara Khan",
      age: 30,
      gender: "Female",
      department: "Neurology",
      status: "Discharged",
    },
    {
      id: 3,
      name: "Usman Malik",
      age: 42,
      gender: "Male",
      department: "Orthopedic",
      status: "Admitted",
    },
    {
      id: 4,
      name: "Ayesha Noor",
      age: 28,
      gender: "Female",
      department: "Dental",
      status: "Pending",
    },
    {
      id: 5,
      name: "Hamza Ali",
      age: 35,
      gender: "Male",
      department: "Cardiology",
      status: "Admitted",
    },
  ];

  return (
    <div className="recent-patients">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Recent Patients</h4>
        <button className="btn btn-outline-primary btn-sm">View All</button>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Department</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.department}</td>

                <td>
                  <span
                    className={`status-badge ${patient.status.toLowerCase()}`}
                  >
                    {patient.status}
                  </span>
                </td>

                <td>
                  <button className="view-btn">
                    <FiEye />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentPatients;
