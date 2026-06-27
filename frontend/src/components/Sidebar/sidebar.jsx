import "./Sidebar.css";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  FaHome,
  FaUniversity,
  FaFileAlt,
  FaGraduationCap,
  FaCog,
  FaSignOutAlt,
  FaUser,
  FaClipboardCheck,
} from "react-icons/fa";

function Sidebar() {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  /* LOGOUT */

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    navigate("/");

  };

  return (

    <div className="sidebar">

      <div>

        {/* LOGO */}

        <div className="sidebar-logo">

          StudyAbroad

        </div>

        {/* MENU */}

        <div className="menu">

          {/* DASHBOARD */}

          <div
            className={`menu-item ${
              location.pathname ===
              "/dashboard"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/dashboard"
              )
            }
          >

            <FaHome />

            Dashboard

          </div>

          {/* PROFILE */}

          <div
            className={`menu-item ${
              location.pathname ===
              "/profile"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate("/profile")
            }
          >

            <FaUser />

            Profile

          </div>

          {/* UNIVERSITIES */}

          <div
            className={`menu-item ${
              location.pathname ===
              "/universities"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/universities"
              )
            }
          >

            <FaUniversity />

            Universities

          </div>

          {/* PROGRAMS */}

          <div
            className={`menu-item ${
              location.pathname ===
              "/programs"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/programs"
              )
            }
          >

            <FaGraduationCap />

            Programs

          </div>

          {/* APPLICATIONS */}

          <div
            className={`menu-item ${
              location.pathname ===
              "/applications"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate("/applications")
            }
          >

            <FaFileAlt />

            Applications

          </div>

          {/* TRACK APPLICATIONS */}

<div
  className={`menu-item ${
    location.pathname ===
    "/track-applications"
      ? "active"
      : ""
  }`}
  onClick={() =>
    navigate(
      "/track-applications"
    )
  }
>

  <FaClipboardCheck />

  Track Applications

</div>

        </div>

      </div>

      {/* LOGOUT */}

      <div
        className="logout"
        onClick={handleLogout}
      >

        <FaSignOutAlt />

        Logout

      </div>

    </div>

  );

}

export default Sidebar;