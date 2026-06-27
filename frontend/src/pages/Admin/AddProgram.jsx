import "./AddProgram.css";

import { useEffect, useState } from "react";

import axios from "axios";

import AdminSidebar
from "../../components/AdminSidebar/AdminSidebar";

function AddProgram() {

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
    universities,
    setUniversities,
  ] = useState([]);

  const [
    formData,
    setFormData,
  ] = useState({

    country: "",

    university: "",

    programName: "",

    degree: "",

    duration: "",

    fees: "",

  });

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

        setUniversities(res.data);

      } catch (error) {

        console.log(error);

      }

    };

  const handleChange =
    (e) => {

      setFormData({

        ...formData,

        [e.target.name]:
          e.target.value,

      });

    };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await axios.post(

          "http://localhost:5000/api/programs/add",

          formData

        );

        alert(
          "Program Added Successfully"
        );

        setFormData({

          country: "",

          university: "",

          programName: "",

          degree: "",

          duration: "",

          fees: "",

        });

      } catch (error) {

        console.log(error);

        alert(
          "Error Adding Program"
        );

      }

    };

  return (

    <div className="add-program-page">

      <AdminSidebar />

      <div className="add-program-main">

        <div className="topbar">

          <div>

            <h1>
              Add Program
            </h1>

            <p>
              Add university programs
              dynamically into MongoDB.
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

        <div className="form-card">

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label>
                Select Country
              </label>

              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              >

                <option value="">
                  Choose Country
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

            <div className="form-group">

              <label>
                Select University
              </label>

              <select
                name="university"
                value={
                  formData.university
                }
                onChange={handleChange}
                required
              >

                <option value="">
                  Choose University
                </option>

                {universities
                  .filter(
                    (uni) =>
                      uni.country ===
                      formData.country
                  )
                  .map((uni) => (

                    <option
                      key={uni._id}
                      value={
                        uni.universityName
                      }
                    >

                      {
                        uni.universityName
                      }

                    </option>

                  ))}

              </select>

            </div>

            <div className="form-group">

              <label>
                Program Name
              </label>

              <input
                type="text"
                name="programName"
                placeholder="Enter Program Name"
                value={
                  formData.programName
                }
                onChange={handleChange}
                required
              />

            </div>

            <div className="form-group">

              <label>
                Degree
              </label>

              <select
                name="degree"
                value={
                  formData.degree
                }
                onChange={handleChange}
                required
              >

                <option value="">
                  Select Degree
                </option>

                <option value="Bachelors">
                  Bachelors
                </option>

                <option value="Masters">
                  Masters
                </option>

                <option value="PhD">
                  PhD
                </option>

              </select>

            </div>

            <div className="form-group">

              <label>
                Duration
              </label>

              <input
                type="text"
                name="duration"
                placeholder="Example: 2 Years"
                value={
                  formData.duration
                }
                onChange={handleChange}
                required
              />

            </div>

            <div className="form-group">

              <label>
                Fees (₹)
              </label>

              <input
                type="number"
                name="fees"
                placeholder="Enter Fees"
                value={
                  formData.fees
                }
                onChange={handleChange}
                required
              />

            </div>

            <button type="submit">

              Add Program

            </button>

          </form>

        </div>

      </div>

    </div>

  );

}

export default AddProgram;