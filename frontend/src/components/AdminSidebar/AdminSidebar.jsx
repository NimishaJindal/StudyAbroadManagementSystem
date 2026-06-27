import "./AdminSidebar.css";

import {
  FaUsers,
  FaUniversity,
  FaBookOpen,
  FaClipboardCheck,
  FaTimesCircle,
  FaHistory,
  FaCheckCircle,
  FaSignOutAlt,
} from "react-icons/fa";

import {
  useNavigate,
  useLocation,
} from "react-router-dom";

function AdminSidebar() {

  const navigate =
    useNavigate();

  const location =
    useLocation();

  const handleLogout = () => {

    localStorage.removeItem(
      "isAdmin"
    );

    localStorage.removeItem(
      "adminUser"
    );

    navigate("/");

  };

  return (

    <div className="admin-sidebar">

      <div>

        <div className="admin-logo">

          StudyAbroad Admin

        </div>

        <div className="admin-menu">

          {/* DASHBOARD */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate("/admin")
            }
          >

            <FaUsers />

            Dashboard

          </div>

          {/* ADD UNIVERSITY */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin/add-university"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/admin/add-university"
              )
            }
          >

            <FaUniversity />

            Add University

          </div>

          {/* ADD PROGRAM */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin/add-program"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/admin/add-program"
              )
            }
          >

            <FaBookOpen />

            Add Program

          </div>

          {/* OPEN ADMISSIONS */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin/add-admission"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/admin/add-admission"
              )
            }
          >

            <FaClipboardCheck />

            Add Admissions

          </div>

          {/* CLOSE ADMISSIONS */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin/close-admission"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/admin/close-admission"
              )
            }
          >

            <FaTimesCircle />

            Close Admissions

          </div>

          {/* ADMISSION HISTORY */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin/admission-history"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/admin/admission-history"
              )
            }
          >

            <FaHistory />

            Admission History

          </div>

          {/* STUDENT APPLICATIONS */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin/student-applications"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/admin/student-applications"
              )
            }
          >

            <FaClipboardCheck />

            Student Applications

          </div>

          {/* REVIEW APPLICATIONS */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin/review-applications"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/admin/review-applications"
              )
            }
          >

            <FaClipboardCheck />

            Review Applications

          </div>

          {/* ACCEPTED OFFERS */}

          <div
            className={`admin-menu-item ${
              location.pathname ===
              "/admin-accepted-offers"
                ? "active"
                : ""
            }`}
            onClick={() =>
              navigate(
                "/admin-accepted-offers"
              )
            }
          >

            <FaCheckCircle />

            Accepted Offers

          </div>

        </div>

      </div>

      <div
        className="admin-logout"
        onClick={handleLogout}
      >

        <FaSignOutAlt />

        Logout

      </div>

    </div>

  );

}

export default AdminSidebar;