import "./TrackApplications.css";

import Sidebar from "../../components/Sidebar/Sidebar";

import { useEffect, useState } from "react";

import axios from "axios";

import {
  FaUniversity,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  
} from "react-icons/fa";

function TrackApplications() {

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
            `http://localhost:5000/api/applications/student/${user?.id}`
          );

        /* ACCEPTED FIRST */

        const sorted =
          res.data.sort((a, b) => {

            if (
              a.offerResponse ===
                "Accepted" &&
              b.offerResponse !==
                "Accepted"
            ) {
              return -1;
            }

            if (
              a.offerResponse !==
                "Accepted" &&
              b.offerResponse ===
                "Accepted"
            ) {
              return 1;
            }

            return 0;

          });

        setApplications(
          sorted
        );

      } catch (error) {

        console.log(error);

      }

    };

  /* ACCEPTED OFFER EXISTS */

  const alreadyAccepted =
    applications.find(
      (app) =>
        app.offerResponse ===
        "Accepted"
    );

  /* HANDLE OFFER */

  const handleOfferResponse =
    async (
      id,
      response
    ) => {

      try {

        await axios.put(
          `http://localhost:5000/api/applications/offer-response/${id}`,
          {
            offerResponse:
              response,
          }
        );

        alert(
          `Offer ${response}`
        );

        fetchApplications();

      } catch (error) {

        console.log(error);

        alert(
          error?.response?.data
            ?.message ||
          "Error updating offer"
        );

      }

    };

  return (

    <div className="track-layout">

      <Sidebar />

      <div className="track-main">

        {/* HEADER */}

        <div className="track-header">

          <div>

            <h1>
              Track Applications
            </h1>

            <p>
              Track admission
              decisions and offers.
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

        {/* GRID */}

        <div className="track-grid">

          {applications.map(
            (item) => (

              <div
                className={`track-card ${
                  item.status
                }`}
                key={item._id}
              >

                {/* TOP */}

                <div className="track-top">

                  <div className="university-icon">

                    <FaUniversity />

                  </div>

                  <div
                    className={`status-badge ${item.status}`}
                  >

                    {item.status ===
                    "Accepted" ? (
                      <FaCheckCircle />
                    ) : item.status ===
                      "Rejected" ? (
                      <FaTimesCircle />
                    ) : (
                      <FaClock />
                    )}

                    <span>
                      {item.status}
                    </span>

                  </div>

                </div>

                {/* CONTENT */}

                <div className="track-content">

                  <h2>
                    {
                      item.university
                    }
                  </h2>

                  <h3>
                    {item.program}
                  </h3>

                </div>

                {/* OFFER SECTION */}

                {item.status ===
                  "Accepted" && (

                  <div className="offer-section">

                    <div className="offer-status">

                      Offer Response:
                      {" "}

                      <strong>

                        {
                          item.offerResponse
                        }

                      </strong>

                    </div>

                    <div className="offer-buttons">

                      {/* ACCEPT */}

                      <button
                        className="accept-btn"
                        disabled={
                          item.offerResponse !==
                            "Pending" ||
                          (
                            alreadyAccepted &&
                            item.offerResponse !==
                              "Accepted"
                          )
                        }
                        onClick={() =>
                          handleOfferResponse(
                            item._id,
                            "Accepted"
                          )
                        }
                      >

                        {item.offerResponse ===
                        "Accepted"
                          ? "Offer Accepted"
                          : "Accept Offer"}

                      </button>

                      {/* REJECT */}

                      <button
                        className="reject-btn"
                        disabled={
                          item.offerResponse !==
                            "Pending" ||
                          (
                            alreadyAccepted &&
                            item.offerResponse !==
                              "Accepted"
                          )
                        }
                        onClick={() =>
                          handleOfferResponse(
                            item._id,
                            "Rejected"
                          )
                        }
                      >

                        {item.offerResponse ===
                        "Rejected"
                          ? "Offer Rejected"
                          : "Reject Offer"}

                      </button>

                    </div>

                  </div>

                )}

              </div>

            )
          )}

        </div>

      </div>

    </div>

  );

}

export default TrackApplications;