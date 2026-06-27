import { useEffect, useState } from "react";

import axios from "axios";

import "./Applications.css";

import Sidebar from "../../components/Sidebar/Sidebar";

import {
  FaUniversity,
  FaCalendarAlt,
  FaUsers,
} from "react-icons/fa";

function Applications() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );
  const getInitials = (name) => {

  if (!name) return "U";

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
    admissions,
    setAdmissions,
  ] = useState([]);

  const [
    appliedPrograms,
    setAppliedPrograms,
  ] = useState([]);

  /* FETCH DATA */

  useEffect(() => {

    fetchAdmissions();

    fetchAppliedPrograms();

  }, []);

  /* FETCH OPEN ADMISSIONS */

  const fetchAdmissions =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/programs"
          );

        const openAdmissions =
          res.data.filter(
            (item) =>
              item.admissionStatus ===
              "Open"
          );

        setAdmissions(
          openAdmissions
        );

      } catch (error) {

        console.log(error);

      }

    };

  /* FETCH APPLIED PROGRAMS */

  const fetchAppliedPrograms =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/applications"
          );

        const applied =
          res.data.filter(
            (item) =>
              item.userId ===
              user?.id
          );

        setAppliedPrograms(
          applied
        );

      } catch (error) {

        console.log(error);

      }

    };

  /* HANDLE APPLY */

const handleApply = async (item) => {

  try {

    /* FETCH STUDENT PROFILE */

    const profileRes = await axios.get(
      `http://localhost:5000/api/profile/${user?.id}`
    );

    const profileData = profileRes.data;

    /* SEND COMPLETE DATA */

    await axios.post(
      "http://localhost:5000/api/applications/apply",
      {

        userId: user?.id,

        email: user?.email,

        university: item.university,

        program: item.programName,

        country: item.country,

        profileData: profileData,

      }
    );

    alert(
      "Application Submitted Successfully"
    );

    fetchAppliedPrograms();

  } catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Error Applying"
    );

  }

};

  return (

    <div className="applications-layout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN */}

      <div className="applications-main">

        {/* HEADER */}

        <div className="applications-header">

          <div>

            <h1>
              Active Admissions
            </h1>

            <p>
              Universities currently
              accepting applications.
            </p>

          </div>

          <div className="profile-box">

  <div className="profile-avatar">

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

        {/* CARDS */}

        <div className="admission-grid">

          {admissions.length > 0 ? (

            admissions.map(
              (item) => (

                <div
                  className="admission-card"
                  key={item._id}
                >

                  <div className="card-top">

                    <div className="university-icon">

                      <FaUniversity />

                    </div>

                    <span className="open-badge">

                      Open

                    </span>

                  </div>

                  <h2>
                    {
                      item.university
                    }
                  </h2>

                  <h3>
                    {
                      item.programName
                    }
                  </h3>

                  <div className="info-row">

                    <FaCalendarAlt />

                    <span>

                      Deadline:
                      {" "}
                      {item.admissionDeadline ||
                        "Not Added"}

                    </span>

                  </div>

                  <div className="info-row">

                    <FaUsers />

                    <span>

                      Seats:
                      {" "}
                      {item.seatsAvailable ||
                        "N/A"}

                    </span>

                  </div>

                  {/* APPLY BUTTON */}

                  <button

                    disabled={
                      appliedPrograms.some(
                        (applied) =>

                          applied.program ===
                            item.programName &&

                          applied.university ===
                            item.university
                      )
                    }

                    onClick={() =>
                      handleApply(item)
                    }
                  >

                    {

                      appliedPrograms.some(
                        (applied) =>

                          applied.program ===
                            item.programName &&

                          applied.university ===
                            item.university
                      )

                        ? "Applied"

                        : "Apply Now"

                    }

                  </button>

                </div>

              )
            )

          ) : (

            <div className="no-data">

              No active admissions
              available.

            </div>

          )}

        </div>

      </div>

    </div>

  );
}

export default Applications;