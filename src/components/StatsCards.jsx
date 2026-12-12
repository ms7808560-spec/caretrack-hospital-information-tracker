import React, { useState, useEffect } from "react";
import { FiUsers, FiUserCheck, FiActivity, FiCalendar } from "react-icons/fi";

const StatsCards = () => {
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    const loadDashboardData = () => {
      setPatients(JSON.parse(localStorage.getItem("patients")) || []);
      setDoctors(JSON.parse(localStorage.getItem("doctors")) || []);
      setAppointments(JSON.parse(localStorage.getItem("appointments")) || []);
      setDepartments(JSON.parse(localStorage.getItem("departments")) || []);
    };

    loadDashboardData();

    window.addEventListener("storage", loadDashboardData);

    return () => {
      window.removeEventListener("storage", loadDashboardData);
    };
  }, []);

  return (
    <div className="row g-4">
      <div className="col-lg-3 col-md-6">
        <div className="stats-card">
          <div className="stats-icon blue">
            <FiUsers />
          </div>
          <h3>{patients.length}</h3>
          <p>Total Patients</p>
        </div>
      </div>

      <div className="col-lg-3 col-md-6">
        <div className="stats-card">
          <div className="stats-icon green">
            <FiUserCheck />
          </div>
          <h3>{doctors.length}</h3>
          <p>Total Doctors</p>
        </div>
      </div>

      <div className="col-lg-3 col-md-6">
        <div className="stats-card">
          <div className="stats-icon orange">
            <FiActivity />
          </div>
          <h3>
            {departments.reduce(
              (total, department) => total + Number(department.beds || 0),
              0,
            )}
          </h3>
          <p>Available Beds</p>
        </div>
      </div>

      <div className="col-lg-3 col-md-6">
        <div className="stats-card">
          <div className="stats-icon purple">
            <FiCalendar />
          </div>
          <h3>
            {
              appointments.filter(
                (appointment) =>
                  appointment.date === new Date().toISOString().split("T")[0],
              ).length
            }
          </h3>
          <p>Today's Appointments</p>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
