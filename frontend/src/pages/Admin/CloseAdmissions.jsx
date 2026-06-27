import "./CloseAdmissions.css";

import { useEffect, useState }
from "react";

import axios from "axios";

import AdminSidebar
from "../../components/AdminSidebar/AdminSidebar";

function CloseAdmissions() {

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

  /* FETCH OPEN ADMISSIONS */

  const fetchPrograms =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/programs"
          );

        const openPrograms =
          res.data.filter(

            (item) =>
              item.admissionStatus ===
              "Open"

          );

        setPrograms(
          openPrograms
        );

      } catch (error) {

        console.log(error);

      }

    };

  /* CLOSE ADMISSION */

  const closeAdmission =
    async (id) => {

      try {

        await axios.put(

          `http://localhost:5000/api/admissions/update/${id}`,

          {
            admissionStatus:
              "Closed",
          }

        );

        alert(
          "Admission Closed Successfully"
        );

        fetchPrograms();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="close-admission-page">

      <AdminSidebar />

      <div className="close-admission-main">

        <div className="topbar">

          <div>

            <h1>
              Close Admissions
            </h1>

            <p>
              Close active admissions
              for universities.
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
                  Program
                </th>

                <th>
                  University
                </th>

                <th>
                  Intake
                </th>

                <th>
                  Seats
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {programs.map(
                (item) => (

                  <tr key={item._id}>

                    <td>
                      {
                        item.programName
                      }
                    </td>

                    <td>
                      {
                        item.university
                      }
                    </td>

                    <td>
                      {
                        item.intake
                      }
                    </td>

                    <td>
                      {
                        item.seatsAvailable
                      }
                    </td>

                    <td>

                      <button
                        className="close-btn"

                        onClick={() =>
                          closeAdmission(
                            item._id
                          )
                        }
                      >

                        Close Admission

                      </button>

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

export default CloseAdmissions;