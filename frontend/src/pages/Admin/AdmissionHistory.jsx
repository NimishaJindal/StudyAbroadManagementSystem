import "./AdmissionHistory.css";

import { useEffect, useState } from "react";

import axios from "axios";

import AdminSidebar
from "../../components/AdminSidebar/AdminSidebar";

function AdmissionHistory() {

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
    programs,
    setPrograms,
  ] = useState([]);

  useEffect(() => {

    fetchPrograms();

  }, []);

  const fetchPrograms =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/programs"
          );

        setPrograms(
          res.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="admission-history-page">

      <AdminSidebar />

      <div className="admission-history-main">

        <div className="topbar">

          <div>

            <h1>

              Admission History

            </h1>

            <p>

              View all admission activity
              for universities and programs.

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

        <div className="admission-card">

          <table className="admission-table">

            <thead>

              <tr>

                <th>
                  University
                </th>

                <th>
                  Program
                </th>

                <th>
                  Degree
                </th>

                <th>
                  Intake
                </th>

                <th>
                  Seats
                </th>

                <th>
                  Deadline
                </th>

                <th>
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {programs.map(
                (item) => (

                  <tr
                    key={item._id}
                  >

                    <td>
                      {
                        item.university
                      }
                    </td>

                    <td>
                      {
                        item.programName
                      }
                    </td>

                    <td>
                      {
                        item.degree
                      }
                    </td>

                    <td>
                      {
                        item.intake ||
                        "N/A"
                      }
                    </td>

                    <td>
                      {
                        item.seatsAvailable ||
                        "N/A"
                      }
                    </td>

                    <td>
                      {
                        item.admissionDeadline ||
                        "N/A"
                      }
                    </td>

                    <td>

                      <span
                        className={
                          item.admissionStatus ===
                          "Open"
                            ? "open-status"
                            : "closed-status"
                        }
                      >

                        {
                          item.admissionStatus ||
                          "Closed"
                        }

                      </span>

                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default AdmissionHistory;