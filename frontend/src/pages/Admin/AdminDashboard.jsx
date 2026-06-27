import "./AdminDashboard.css";

import { useNavigate } from "react-router-dom";

import AdminSidebar from "../../components/AdminSidebar/AdminSidebar";

import {
  FaUniversity,
  FaBookOpen,
  FaClipboardCheck,
  FaTimesCircle,
  FaHistory,
} from "react-icons/fa";

function AdminDashboard() {

  const navigate = useNavigate();

  const adminUser = JSON.parse(
    localStorage.getItem("adminUser")
  );
  const getInitials = (name) => {

  if (!name) return "?";

  const words = name.trim().split(" ");

  if (words.length === 1) {

    return words[0][0].toUpperCase();

  }

  return (
    words[0][0] +
    words[words.length - 1][0]
  ).toUpperCase();

};

  return (

    <div className="admin-dashboard">

      {/* SIDEBAR */}

      <AdminSidebar />

      {/* MAIN */}

      <div className="admin-main">

        {/* TOPBAR */}

        <div className="admin-topbar">

          <div>

            <h1>
              Welcome Admin
            </h1>

            <p>
              Manage universities,
              programs and admissions
              dynamically.
            </p>

          </div>

          <div className="admin-profile">

              <div className="profile-avatar">

                {getInitials(adminUser?.name)}

              </div>
            <div>

              <h4>
                {adminUser?.name}
              </h4>

              <p>
                Administrator
              </p>

            </div>

          </div>

        </div>

        {/* CARDS */}

        <div className="admin-cards">

          {/* UNIVERSITY */}

          <div
            className="admin-card"
            onClick={() =>
              navigate(
                "/admin/add-university"
              )
            }
          >

            <div className="card-icon university">

              <FaUniversity />

            </div>

            <h2>
              Add Universities
            </h2>

            <p>
              Add country wise
              universities dynamically.
            </p>

          </div>

          {/* PROGRAM */}

          <div
            className="admin-card"
            onClick={() =>
              navigate(
                "/admin/add-program"
              )
            }
          >

            <div className="card-icon program">

              <FaBookOpen />

            </div>

            <h2>
              Add Programs
            </h2>

            <p>
              Create programs for
              universities.
            </p>

          </div>

          {/* OPEN ADMISSION */}

          <div
            className="admin-card"
            onClick={() =>
              navigate(
                "/admin/add-admission"
              )
            }
          >

            <div className="card-icon admissions">

              <FaClipboardCheck />

            </div>

            <h2>
              Open Admissions
            </h2>

            <p>
              Open admission status,
              deadlines and seats.
            </p>

          </div>

          {/* CLOSE ADMISSION */}

          <div
            className="admin-card"
            onClick={() =>
              navigate(
                "/admin/close-admission"
              )
            }
          >

            <div className="card-icon admissions">

              <FaTimesCircle />

            </div>

            <h2>
              Close Admissions
            </h2>

            <p>
              Close active admissions
              for programs.
            </p>

          </div>

          {/* ADMISSION HISTORY */}

          <div
            className="admin-card"
            onClick={() =>
              navigate(
                "/admin/admission-history"
              )
            }
          >

            <div className="card-icon admissions">

              <FaHistory />

            </div>

            <h2>
              Admission History
            </h2>

            <p>
              View complete admission
              synopsis and status.
            </p>

          </div>

          {/* STUDENT APPLICATIONS */}

          <div
            className="admin-card"
            onClick={() =>
              navigate(
                "/admin/student-applications"
              )
            }
          >

            <div className="card-icon admissions">

              <FaClipboardCheck />

            </div>

            <h2>
              Student Applications
            </h2>

            <p>
              View students who applied
              for universities and programs.
            </p>

          </div>

          {/* REVIEW APPLICATIONS */}

          <div
            className="admin-card"
            onClick={() =>
              navigate(
                "/admin/review-applications"
              )
            }
          >

            <div className="card-icon admissions">

              <FaClipboardCheck />

            </div>

            <h2>
              Review Applications
            </h2>

            <p>
              Review and manage
              student applications.
            </p>

          </div>

          {/* ACCEPTED OFFERS */}

          <div
            className="admin-card"
            onClick={() =>
              navigate(
                "/admin-accepted-offers"
              )
            }
          >

            <div className="card-icon admissions">

              <FaClipboardCheck />

            </div>

            <h2>
              Accepted Offers
            </h2>

            <p>
              View students who
              accepted their offers.
            </p>

          </div>

        </div>

      </div>

    </div>

  );

}

export default AdminDashboard;