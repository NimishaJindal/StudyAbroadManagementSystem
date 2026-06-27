import "./Dashboard.css";

import { useEffect, useState } from "react";

import axios from "axios";

import Sidebar from "../../components/Sidebar/Sidebar";

import {
  FaUniversity,
  FaFileAlt,
  FaGraduationCap,
  FaUserCheck,
} from "react-icons/fa";

function Dashboard() {

  const user = JSON.parse(
    localStorage.getItem("user")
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
    universities,
    setUniversities,
  ] = useState([]);

  const [
    programs,
    setPrograms,
  ] = useState([]);

  const [
    applications,
    setApplications,
  ] = useState([]);

  const [
    profile,
    setProfile,
  ] = useState(null);

  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");

  useEffect(() => {

    fetchDashboardData();

  }, []);

  const fetchDashboardData =
    async () => {

      try {

        const [
          universityRes,
          programRes,
          applicationRes,
          profileRes,
        ] = await Promise.all([

          axios.get(
            "http://localhost:5000/api/universities"
          ),

          axios.get(
            "http://localhost:5000/api/programs"
          ),

          axios.get(
            `http://localhost:5000/api/applications/student/${user?.id}`
          ),

          axios.get(
            `http://localhost:5000/api/profile/${user?.id}`
          ),

        ]);

        setUniversities(
          universityRes.data
        );

        setPrograms(
          programRes.data
        );

        setApplications(
          applicationRes.data
        );

        setProfile(
          profileRes.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  const filteredApplications =
    applications.filter((item) => {

      const search =
        searchTerm.toLowerCase();

      return (

        item.university
          ?.toLowerCase()
          .includes(search)

        ||

        item.program
          ?.toLowerCase()
          .includes(search)

      );

    });

  const acceptedOffer =
    applications.find(
      (app) =>
        app.offerResponse ===
        "Accepted"
    );

  return (

    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN */}

      <div className="main-content">

        {/* SEARCH */}

        <div className="topbar">

          <input
            type="text"
            placeholder="Search university or program..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
          />

          <div className="user-profile">

            <div className="user-avatar">

              {getInitials(user?.name)}

            </div>

            <div>

              <h4>
                {user?.name}
              </h4>

              <p>
                Student
              </p>

            </div>

          </div>

        </div>

        {/* WELCOME */}

        <div className="welcome-section">

          <h1>

            Welcome back,
            {" "}
            {user?.name}
            !

          </h1>

          <p>

            Here's what's happening
            with your study abroad
            journey.

          </p>

        </div>

        {/* ACCEPTED OFFER BANNER */}

        {acceptedOffer && (

          <div className="success-banner">

            🎉 Congratulations!

            You have accepted an
            offer from

            <strong>

              {" "}
              {
                acceptedOffer.university
              }

            </strong>

            {" "}
            for

            {" "}

            <strong>

              {
                acceptedOffer.program
              }

            </strong>

          </div>

        )}

        {/* STATS */}

        <div className="stats-container">

          {/* UNIVERSITIES */}

          <div className="stat-card">

            <FaUniversity
              className="stat-icon blue"
            />

            <div>

              <h2>

                {
                  universities.length
                }

              </h2>

              <p>

                Universities

              </p>

            </div>

          </div>

          {/* APPLICATIONS */}

          <div className="stat-card">

            <FaFileAlt
              className="stat-icon green"
            />

            <div>

              <h2>

                {
                  applications.length
                }

              </h2>

              <p>

                Applications Submitted

              </p>

            </div>

          </div>

          {/* PROGRAMS */}

          <div className="stat-card">

            <FaGraduationCap
              className="stat-icon purple"
            />

            <div>

              <h2>

                {
                  programs.length
                }

              </h2>

              <p>

                Programs Available

              </p>

            </div>

          </div>

          {/* OFFERS ACCEPTED */}

          <div className="stat-card">

            <FaUserCheck
              className="stat-icon yellow"
            />

            <div>

              <h2>

                {
                  applications.filter(
                    (app) =>
                      app.offerResponse ===
                      "Accepted"
                  ).length
                }

              </h2>

              <p>

                Offers Accepted

              </p>

            </div>

          </div>

        </div>

        {/* RECENT APPLICATIONS */}

        <div className="applications-section">

          <div className="section-header">

            <h2>

              Recent Applications

            </h2>

          </div>

          {filteredApplications.length >
          0 ? (

            filteredApplications
              .slice(0, 10)
              .map((item) => (

                <div
                  className="application-card"
                  key={item._id}
                >

                  <div>

                    <h3>

                      {
                        item.university
                      }

                    </h3>

                    <p>

                      {
                        item.program
                      }

                    </p>

                  </div>

                  <span
                    className={`status ${
                      item.status ===
                      "Accepted"
                        ? "submitted"
                        : item.status ===
                          "Rejected"
                        ? "draft"
                        : "review"
                    }`}
                  >

                    {
                      item.status
                    }

                  </span>

                </div>

              ))

          ) : (

            <div
              className="application-card"
            >

              <p>

                No matching
                applications found.

              </p>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default Dashboard;