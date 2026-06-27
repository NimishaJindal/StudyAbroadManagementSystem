import { useEffect, useState } from "react";

import axios from "axios";

import "./Universities.css";

import Sidebar from "../../components/Sidebar/Sidebar";

function Universities() {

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

  /* ================= STATES ================= */

  const [
    universitiesData,
    setUniversitiesData,
  ] = useState([]);

  const [
    selectedCountry,
    setSelectedCountry,
  ] = useState("USA");

  const [
    sortOrder,
    setSortOrder,
  ] = useState("lowToHigh");

  /* ================= FETCH UNIVERSITIES ================= */

  useEffect(() => {

    fetchUniversities();

  }, []);

  const fetchUniversities =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/universities"
          );

        setUniversitiesData(
          res.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  /* ================= FILTER ================= */

  const filteredUniversities =
    universitiesData

      .filter(
        (uni) =>
          uni.country
            ?.toLowerCase() ===
          selectedCountry.toLowerCase()
      )

      .sort((a, b) => {

        if (
          sortOrder ===
          "lowToHigh"
        ) {

          return (
            a.budget - b.budget
          );

        }

        return (
          b.budget - a.budget
        );

      });

  return (

    <div className="universities-layout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN */}

      <div className="universities-main">

        {/* HEADER */}

        <div className="universities-header">

          <div>

            <h1>
              Explore Universities
            </h1>

            <p>
              Find universities based on
              country and budget.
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

        {/* FLAGS */}

        <div className="flags-container">

          {/* USA */}

          <div
            className={`flag-card ${
              selectedCountry === "USA"
                ? "active-flag"
                : ""
            }`}
            onClick={() =>
              setSelectedCountry("USA")
            }
          >

            <img
              src="https://flagcdn.com/w320/us.png"
              alt="USA"
            />

            <span>
              USA
            </span>

          </div>

          {/* UK */}

          <div
            className={`flag-card ${
              selectedCountry === "UK"
                ? "active-flag"
                : ""
            }`}
            onClick={() =>
              setSelectedCountry("UK")
            }
          >

            <img
              src="https://flagcdn.com/w320/gb.png"
              alt="UK"
            />

            <span>
              UK
            </span>

          </div>

          {/* AUSTRALIA */}

          <div
            className={`flag-card ${
              selectedCountry ===
              "Australia"
                ? "active-flag"
                : ""
            }`}
            onClick={() =>
              setSelectedCountry(
                "Australia"
              )
            }
          >

            <img
              src="https://flagcdn.com/w320/au.png"
              alt="Australia"
            />

            <span>
              Australia
            </span>

          </div>

          {/* CANADA */}

          <div
            className={`flag-card ${
              selectedCountry ===
              "Canada"
                ? "active-flag"
                : ""
            }`}
            onClick={() =>
              setSelectedCountry(
                "Canada"
              )
            }
          >

            <img
              src="https://flagcdn.com/w320/ca.png"
              alt="Canada"
            />

            <span>
              Canada
            </span>

          </div>

        </div>

        {/* FILTER */}

        <div className="budget-filter">

          <div className="filter-top">

            <label>
              Sort Universities By Budget
            </label>

            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(
                  e.target.value
                )
              }
            >

              <option value="lowToHigh">

                Low to High

              </option>

              <option value="highToLow">

                High to Low

              </option>

            </select>

          </div>

        </div>

        {/* TABLE */}

        <div className="table-container">

          <table>

            <thead>

              <tr>

                <th>
                  University
                </th>

                <th>
                  City
                </th>

                <th>
                  Budget
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredUniversities.length >
              0 ? (

                filteredUniversities.map(
                  (uni) => (

                    <tr key={uni._id}>

                      <td>
                        {
                          uni.universityName
                        }
                      </td>

                      <td>
                        {uni.city}
                      </td>

                      <td>

                        ₹
                        {uni.budget.toLocaleString()}

                      </td>

                    </tr>

                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="3"
                    style={{
                      textAlign:
                        "center",
                      padding:
                        "20px",
                    }}
                  >

                    No universities
                    found.

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}

export default Universities;