import "./StudentApplications.css";

import { useEffect, useState } from "react";

import axios from "axios";

import {
  FaUniversity,
  FaEye,
} from "react-icons/fa";

import AdminSidebar
from "../../components/AdminSidebar/AdminSidebar";

function StudentApplications() {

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

  const [
    applications,
    setApplications,
  ] = useState([]);

  const [
    selectedStudent,
    setSelectedStudent,
  ] = useState(null);

  useEffect(() => {

    fetchApplications();

  }, []);

  const fetchApplications =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/applications"
          );

        setApplications(
          res.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="student-app-page">

      <AdminSidebar />

      <div className="student-app-main">

        <div className="topbar">

          <div>

            <h1>
              Student Applications
            </h1>

            <p>
              Students who applied
              for admissions.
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

        <div className="student-grid">

          {applications.map((item) => (

            <div
              className="student-card"
              key={item._id}
            >

              <div className="card-top">

                <div className="student-icon">

                  <FaUniversity />

                </div>

                <span className="status-badge">

                  Applied

                </span>

              </div>

              <h2>
                {item.studentName}
              </h2>

              <h3>
                {item.program}
              </h3>

              <p>
                {item.university}
              </p>

              <button
                className="details-btn"
                onClick={() =>
                  setSelectedStudent(item)
                }
              >

                <FaEye />

                View Details

              </button>

            </div>

          ))}

        </div>

      </div>

      {selectedStudent && (

        <div className="modal-overlay">

          <div className="modal-box">

            <h2>
              Student Details
            </h2>

            <div className="details-grid">

              <div>
                <strong>Full Name</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.fullName
                  }
                </p>
              </div>

              <div>
                <strong>Email</strong>
                <p>
                  {
                    selectedStudent
                    ?.studentEmail
                  }
                </p>
              </div>

              <div>
                <strong>Phone</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.phone
                  }
                </p>
              </div>

              <div>
                <strong>Gender</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.gender
                  }
                </p>
              </div>

              <div>
                <strong>Date of Birth</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.dob
                  }
                </p>
              </div>

              <div>
                <strong>Address</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.address
                  }
                </p>
              </div>

              <div>
                <strong>City</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.city
                  }
                </p>
              </div>

              <div>
                <strong>State</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.state
                  }
                </p>
              </div>

              <div>
                <strong>Country</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.country
                  }
                </p>
              </div>

              <div>
                <strong>Father Name</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.fatherName
                  }
                </p>
              </div>

              <div>
                <strong>Mother Name</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.motherName
                  }
                </p>
              </div>

              <div>
                <strong>Parent Phone</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.parentPhone
                  }
                </p>
              </div>

              <div>
                <strong>Family Income</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.familyIncome
                  }
                </p>
              </div>

              <div>
                <strong>10th Percentage</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.tenthPercentage
                  }
                </p>
              </div>

              <div>
                <strong>12th Percentage</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.twelfthPercentage
                  }
                </p>
              </div>

              <div>
                <strong>Graduation CGPA</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.graduationCGPA
                  }
                </p>
              </div>

              <div>
                <strong>Masters CGPA</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.mastersCGPA
                  }
                </p>
              </div>

              <div>
                <strong>TOEFL Score</strong>
                <p>
                  {
                    selectedStudent
                    ?.profileData
                    ?.toeflScore
                  }
                </p>
              </div>

            </div>

            <button
              className="close-btn"
              onClick={() =>
                setSelectedStudent(null)
              }
            >

              Close

            </button>

          </div>

        </div>

      )}

    </div>

  );

}

export default StudentApplications;