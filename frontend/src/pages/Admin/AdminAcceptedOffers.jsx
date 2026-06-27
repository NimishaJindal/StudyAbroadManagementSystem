import { useEffect, useState } from "react";

import axios from "axios";

import "./AdminAcceptedOffers.css";

import AdminSidebar
from "../../components/AdminSidebar/AdminSidebar";

import {
  FaUniversity,
  FaCheckCircle,
  FaUserGraduate,
} from "react-icons/fa";

function AdminAcceptedOffers() {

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
    offers,
    setOffers,
  ] = useState([]);

  useEffect(() => {

    fetchAcceptedOffers();

  }, []);

  const fetchAcceptedOffers =
    async () => {

      try {

        const res =
          await axios.get(
            "http://localhost:5000/api/applications"
          );

        const accepted =
          res.data.filter(
            (item) =>
              item.offerResponse ===
              "Accepted"
          );

        setOffers(
          accepted
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="accepted-page">

      <AdminSidebar />

      <div className="accepted-main">

        <div className="accepted-header">

          <div>

            <h1>

              Accepted Offers

            </h1>

            <p>

              Students who have officially
              accepted their university offer.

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

        {offers.length === 0 ? (

          <div className="no-data">

            No student has accepted
            an offer yet.

          </div>

        ) : (

          <div className="accepted-grid">

            {offers.map((item) => (

              <div
                className="accepted-card"
                key={item._id}
              >

                <div className="accepted-top">

                  <div className="accepted-icon">

                    <FaUniversity />

                  </div>

                  <div className="accepted-badge">

                    <FaCheckCircle />

                    Accepted

                  </div>

                </div>

                <h2>

                  {item.university}

                </h2>

                <h3>

                  {item.program}

                </h3>

                <div className="student-box">

                  <FaUserGraduate />

                  <div>

                    <h4>

                      {item.studentName}

                    </h4>

                    <p>

                      {item.studentEmail}

                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default AdminAcceptedOffers;