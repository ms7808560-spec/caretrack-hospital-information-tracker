import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import RecentPatients from "./components/RecentPatients";
import UpcomingAppointments from "./components/UpcomingAppointments";
import Patients from "./components/Patients";
import Doctors from "./components/Doctors";
import Appointments from "./components/Appointments";
import Departments from "./components/Departments";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [dashboardKey, setDashboardKey] = useState(0);

  useEffect(() => {
    setDashboardKey((previousKey) => previousKey + 1);
  }, [activePage]);

  return (
    <div className="d-flex app-layout">
      <Sidebar onNavigate={setActivePage} />

      <div className="main-content">
        <Header />

        <div className="container-fluid p-4 dashboard-content">
          {activePage === "dashboard" && (
            <>
              <div className="dashboard-heading">
                <div>
                  <h1>Dashboard</h1>
                  <p>Welcome to CareTrack Hospital Management System</p>
                </div>

                <button className="btn btn-primary">+ Add New Patient</button>
              </div>

              <StatsCards key={dashboardKey} />
              <RecentPatients />
              <UpcomingAppointments />
            </>
          )}

          {activePage === "patients" && <Patients />}

          {activePage === "doctors" && <Doctors />}

          {activePage === "appointments" && <Appointments />}

          {activePage === "departments" && <Departments />}
        </div>
      </div>
    </div>
  );
}

export default App;
