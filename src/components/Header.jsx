import React from "react";
import { FiSearch, FiBell, FiChevronDown } from "react-icons/fi";

const Header = () => {
  return (
    <div className="header">
      <div className="header-search">
        <FiSearch />

        <input type="text" placeholder="Search patients, doctors..." />
      </div>

      <div className="header-right">
        <div className="header-date">December 2026</div>

        <div className="notification">
          <FiBell />
          <span className="notification-dot"></span>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">AD</div>

          <div className="admin-info">
            <h6>Admin User</h6>
            <small>Administrator</small>
          </div>

          <FiChevronDown />
        </div>
      </div>
    </div>
  );
};

export default Header;
