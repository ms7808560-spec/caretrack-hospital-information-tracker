import React from "react";
import { FiCalendar, FiClock } from "react-icons/fi";

const UpcomingAppointments = () => {
  const appointments = [
    {
      id: 1,
      patient: "Ali Ahmed",
      doctor: "Dr. Ahmed",
      department: "Cardiology",
      time: "09:00 AM",
      date: "Dec 12, 2026",
    },
    {
      id: 2,
      patient: "Sara Khan",
      doctor: "Dr. Fatima",
      department: "Neurology",
      time: "10:30 AM",
      date: "Dec 12, 2026",
    },
    {
      id: 3,
      patient: "Usman Malik",
      doctor: "Dr. Bilal",
      department: "Orthopedic",
      time: "12:00 PM",
      date: "Dec 13, 2026",
    },
    {
      id: 4,
      patient: "Ayesha Noor",
      doctor: "Dr. Hassan",
      department: "Dental",
      time: "02:00 PM",
      date: "Dec 13, 2026",
    },
  ];

  return (
    <div className="upcoming-appointments">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Upcoming Appointments</h4>
        <button className="btn btn-outline-primary btn-sm">View All</button>
      </div>

      {appointments.map((appointment) => (
        <div className="appointment-item" key={appointment.id}>
          <div className="appointment-icon">
            <FiCalendar />
          </div>

          <div className="appointment-info">
            <h6>{appointment.patient}</h6>
            <p>
              {appointment.doctor} • {appointment.department}
            </p>
          </div>

          <div className="appointment-time">
            <span>
              <FiClock /> {appointment.time}
            </span>
            <small>{appointment.date}</small>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UpcomingAppointments;
