import "./ApplicationReview.css";

import { useEffect, useState } from "react";

import axios from "axios";

import AdminSidebar
from "../../components/AdminSidebar/AdminSidebar";

function ApplicationReview() {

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

  const updateStatus =
    async (
      id,
      status
    ) => {

      try {

        await axios.put(
          `http://localhost:5000/api/applications/status/${id}`,
          { status }
        );

        fetchApplications();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="review-page">

      <AdminSidebar />

      <div className="review-main">

        <div className="topbar">

          <div>

            <h1>

              Review Applications

            </h1>

            <p>

              Accept or reject
              student applications.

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

        <div className="review-grid">

          {applications.map((item) => (

            <div
              className="review-card"
              key={item._id}
            >

              <h2>

                {item.studentName}

              </h2>

              <h3>

                {item.program}

              </h3>

              <p>

                {item.university}

              </p>

              <div className="status-box">

                Status:

                {" "}

                <span>

                  {item.status}

                </span>

              </div>

              <div className="btn-group">

                <button
                  className="accept-btn"
                  disabled={
                    item.status !==
                    "Pending"
                  }
                  onClick={() =>
                    updateStatus(
                      item._id,
                      "Accepted"
                    )
                  }
                >

                  Accept

                </button>

                <button
                  className="reject-btn"
                  disabled={
                    item.status !==
                    "Pending"
                  }
                  onClick={() =>
                    updateStatus(
                      item._id,
                      "Rejected"
                    )
                  }
                >

                  Reject

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default ApplicationReview;