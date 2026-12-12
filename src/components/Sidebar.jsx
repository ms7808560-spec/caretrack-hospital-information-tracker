import React from "react";
import {
  FiGrid,
  FiUsers,
  FiUserCheck,
  FiCalendar,
  FiActivity,
  FiSettings,
} from "react-icons/fi";

const Sidebar = ({ onNavigate }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <FiActivity />
        <h3>CareTrack</h3>
      </div>

      <ul className="sidebar-menu">
        <li onClick={() => onNavigate("dashboard")}>
          <FiGrid />
          <span>Dashboard</span>
        </li>

        <li onClick={() => onNavigate("patients")}>
          <FiUsers />
          <span>Patients</span>
        </li>

        <li onClick={() => onNavigate("doctors")}>
          <FiUserCheck />
          <span>Doctors</span>
        </li>

        <li onClick={() => onNavigate("appointments")}>
          <FiCalendar />
          <span>Appointments</span>
        </li>

        <li onClick={() => onNavigate("departments")}>
          <FiActivity />
          <span>Departments</span>
        </li>

        <li>
          <FiSettings />
          <span>Settings</span>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
