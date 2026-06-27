import "./Programs.css";

import { useEffect, useState } from "react";

import axios from "axios";

import Sidebar from "../../components/Sidebar/Sidebar";

import {
  FaBookOpen,
  FaUniversity,
  FaGlobe,
  FaGraduationCap,
} from "react-icons/fa";

function Programs() {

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

  const [programs,
    setPrograms] =
    useState([]);

  const [universities,
    setUniversities] =
    useState([]);

  const [searchTerm,
    setSearchTerm] =
    useState("");

  const [selectedCountry,
    setSelectedCountry] =
    useState("All");

  /* ================= FETCH DATA ================= */

  useEffect(() => {

    fetchAllData();

  }, []);

  /* FETCH PROGRAMS + UNIVERSITIES */

  const fetchAllData =
    async () => {

      try {

        /* FETCH PROGRAMS */

        const programsRes =
          await axios.get(
            "http://localhost:5000/api/programs"
          );

        /* FETCH UNIVERSITIES */

        const universitiesRes =
          await axios.get(
            "http://localhost:5000/api/universities"
          );

        /* MERGE COUNTRY INTO PROGRAMS */

        const updatedPrograms =
          programsRes.data.map(
            (program) => {

              const matchedUniversity =
                universitiesRes.data.find(

                  (uni) =>

                    uni.universityName ===
                    program.university

                );

              return {

                ...program,

                country:
                  matchedUniversity?.country ||
                  "N/A",

              };

            }
          );

        setPrograms(updatedPrograms);

        setUniversities(
          universitiesRes.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  /* ================= FILTER ================= */

  const filteredPrograms =
    programs.filter((program) => {

      /* COUNTRY FILTER */

      const matchesCountry =

        selectedCountry === "All"

        ||

        program.country ===
        selectedCountry;

      /* SEARCH FILTER */

      const matchesSearch =

        program.programName
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          )

        ||

        program.university
          ?.toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      return (
        matchesCountry &&
        matchesSearch
      );

    });

  return (

    <div className="programs-layout">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN */}

      <div className="programs-main">

        {/* HEADER */}

        <div className="programs-header">

          <div>

            <h1>
              Explore Programs
            </h1>

            <p>
              Discover programs offered by
              universities around the world.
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

        {/* SEARCH */}

        <div className="search-section">

          <input
            type="text"
            placeholder="Search programs, universities..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
          />

        </div>

        {/* STATS */}

        <div className="stats-grid">

          {/* TOTAL PROGRAMS */}

          <div className="stat-card">

            <div className="stat-icon green">

              <FaBookOpen />

            </div>

            <div>

              <h2>
                {filteredPrograms.length}
              </h2>

              <p>
                Total Programs
              </p>

            </div>

          </div>

          {/* UNIVERSITIES */}

          <div className="stat-card">

            <div className="stat-icon blue">

              <FaUniversity />

            </div>

            <div>

              <h2>

                {

                  [
                    ...new Set(
                      filteredPrograms.map(
                        (p) =>
                          p.university
                      )
                    ),
                  ].length

                }

              </h2>

              <p>
                Universities
              </p>

            </div>

          </div>


          {/* COUNTRIES */}

          <div className="stat-card">

            <div className="stat-icon orange">

              <FaGlobe />

            </div>

            <div>

              <h2>

                {

                  [
                    ...new Set(
                      programs.map(
                        (p) =>
                          p.country
                      )
                    ),
                  ].length

                }

              </h2>

              <p>
                Countries
              </p>

            </div>

          </div>

        </div>

        {/* TABLE */}

        <div className="programs-table-container">

          {/* TABLE TOP */}

          <div className="table-top">

            <h2>
              Available Programs
            </h2>

            {/* COUNTRY FILTER */}

            <div className="country-filter-box">

              <select
                className="country-filter-dropdown"
                value={selectedCountry}
                onChange={(e) =>
                  setSelectedCountry(
                    e.target.value
                  )
                }
              >

                <option value="All">
                  All Countries
                </option>

                <option value="USA">
                  USA
                </option>

                <option value="UK">
                  UK
                </option>

                <option value="Canada">
                  Canada
                </option>

                <option value="Australia">
                  Australia
                </option>

              </select>

            </div>

          </div>

          {/* TABLE */}

          <table>

            <thead>

              <tr>

                <th>
                  Program
                </th>

                <th>
                  University
                </th>

                <th>
                  Country
                </th>

                <th>
                  Degree
                </th>

                <th>
                  Duration
                </th>

                <th>
                  Fees
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredPrograms.map(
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
                        item.country
                      }
                    </td>

                    <td>
                      {
                        item.degree
                      }
                    </td>

                    <td>
                      {
                        item.duration
                      }
                    </td>

                    <td>

                      ₹
                      {Number(
                        item.fees
                      ).toLocaleString()}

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

export default Programs;