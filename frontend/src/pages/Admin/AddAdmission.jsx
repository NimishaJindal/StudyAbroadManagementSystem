import "./AddAdmission.css";

import { useEffect, useState }
from "react";

import axios from "axios";

import AdminSidebar
from "../../components/AdminSidebar/AdminSidebar";

import { useNavigate } from "react-router-dom";

function AddAdmission() {

  const adminUser = JSON.parse(
    localStorage.getItem("adminUser")
  );

  const navigate = useNavigate();

const handleLogout = () => {

  localStorage.removeItem(
    "adminUser"
  );

  navigate("/admin-login");

};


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

  /* FETCH PROGRAMS */

  const fetchPrograms =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/programs"
          );

        setPrograms(res.data);

      } catch (error) {

        console.log(error);

      }

    };

  /* UPDATE */

  const handleUpdate =
    async (
      id,
      field,
      value
    ) => {

      try {

        await axios.put(

          `http://localhost:5000/api/admissions/update/${id}`,

          {
            [field]: value,
          }

        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="add-admission-page">

      <AdminSidebar />

      <div className="add-admission-main">

        <div className="topbar">

          <div>

            <h1>
              Open Admissions
            </h1>

            <p>
              Open admissions for
              university programs.
            </p>

          </div>

          <div className="admin-profile">

            <div className="profile-avatar">

              {getInitials(
                adminUser?.name
              )}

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
                  Deadline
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

                  <tr
                    key={item._id}
                  >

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

                      <input
                        type="date"
                        onBlur={(e) =>
                          handleUpdate(

                            item._id,

                            "admissionDeadline",

                            e.target.value

                          )
                        }
                      />

                    </td>

                    <td>

                      <input
                        type="text"
                        placeholder="Fall 2026"
                        onBlur={(e) =>
                          handleUpdate(

                            item._id,

                            "intake",

                            e.target.value

                          )
                        }
                      />

                    </td>

                    <td>

                      <input
                        type="number"
                        placeholder="50"
                        onBlur={(e) =>
                          handleUpdate(

                            item._id,

                            "seatsAvailable",

                            e.target.value

                          )
                        }
                      />

                    </td>

                    <td>

                      <button
                        className="confirm-btn"
                        onClick={async () => {

                          await handleUpdate(

                            item._id,

                            "admissionStatus",

                            "Open"

                          );

                          alert(
                            "Admission Opened Successfully"
                          );

                        }}
                      >

                        Open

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

export default AddAdmission;