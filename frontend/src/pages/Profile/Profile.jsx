import "./Profile.css";
import Sidebar from "../../components/Sidebar/Sidebar";
import { useState, useEffect } from "react";
import axios from "axios";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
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

  /* SUBMIT STATE */
  const [submitted, setSubmitted] = useState(false);

  /* YEARS */
  const years = [];

  for (let i = 2026; i >= 1980; i--) {
    years.push(i);
  }

  /* DROPDOWNS */
  const countries = ["India", "USA", "Canada", "UK", "Australia"];

  const states = ["Punjab", "Delhi", "Maharashtra", "Gujarat", "Haryana"];

  const cities = ["Amritsar", "Delhi", "Mumbai", "Ahmedabad", "Chandigarh"];

  /* FORM STATE */
  const [formData, setFormData] = useState({
    userId: user?.id,

    /* PERSONAL */
    fullName: "",
    age: "",
    dob: "",
    aadhaar: "",
    gender: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",

    /* FAMILY */
    fatherName: "",
    motherName: "",
    parentPhone: "",
    familyIncome: "",

    /* 10TH */
    tenthSchool: "",
    tenthBoard: "",
    tenthPercentage: "",
    tenthYear: "",

    /* 12TH */
    twelfthSchool: "",
    twelfthBoard: "",
    twelfthPercentage: "",
    twelfthYear: "",

    /* GRADUATION */
    graduationCollege: "",
    graduationDegree: "",
    graduationCGPA: "",
    graduationYear: "",

    /* MASTERS */
    mastersCollege: "",
    mastersDegree: "",
    mastersCGPA: "",
    mastersYear: "",

    /* STUDY ABROAD */
    toeflScore: "",

    /* DOCUMENTS */
    aadhaarDoc: null,
    tenthDoc: null,
    twelfthDoc: null,
    graduationDoc: null,
    mastersDoc: null,
    resumeDoc: null,
    sopDoc: null,
  });

  /* HANDLE CHANGE */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* HANDLE FILE */
  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.files[0],
    });
  };

  /* FETCH PROFILE */
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/profile/${user?.id}`
      );

      if (res.data) {
        setFormData(res.data);
        setSubmitted(true);
      }
    } catch (error) {
      console.log(error);
    }
  };

  /* SAVE PROFILE */
  const handleSave = async () => {
    const confirmSubmit = window.confirm(
      "Are you sure you want to submit profile? Once submitted it cannot be edited."
    );

    if (!confirmSubmit) return;

    /* REQUIRED FIELDS */
    if (!formData.fullName) {
      return alert("Full Name is Required");
    }

    if (!formData.phone) {
      return alert("Phone Number is Required");
    }

    if (!formData.parentPhone) {
      return alert("Parent Phone Number is Required");
    }

    if (!formData.aadhaar) {
      return alert("Aadhaar Number is Required");
    }

    if (!formData.tenthPercentage) {
      return alert("10th Percentage is Required");
    }

    if (!formData.twelfthPercentage) {
      return alert("12th Percentage is Required");
    }

    /* PHONE VALIDATION */
    if (formData.phone.length !== 10) {
      return alert("Phone Number must be 10 digits");
    }

    if (formData.parentPhone.length !== 10) {
      return alert("Parent Phone Number must be 10 digits");
    }

    /* AADHAAR VALIDATION */
    if (formData.aadhaar.length !== 12) {
      return alert("Aadhaar Number must be 12 digits");
    }

    /* REQUIRED DOCUMENTS */
    if (!formData.aadhaarDoc) {
      return alert("Aadhaar Card is Required");
    }

    if (!formData.tenthDoc) {
      return alert("10th Marksheet is Required");
    }

    if (!formData.twelfthDoc) {
      return alert("12th Marksheet is Required");
    }

    if (!formData.graduationDoc) {
      return alert("Graduation Documents are Required");
    }

    if (!formData.mastersDoc) {
      return alert("Master's Documents are Required");
    }

    if (!formData.resumeDoc) {
      return alert("Resume is Required");
    }

    if (!formData.sopDoc) {
      return alert("SOP Document is Required");
    }

    try {
      const data = new FormData();

      for (const key in formData) {
        data.append(key, formData[key]);
      }

      await axios.post(
        "http://localhost:5000/api/profile/save",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Profile Submitted Successfully");
      setSubmitted(true);
    } catch (error) {
      console.log(error);
      alert("Error Saving Profile");
    }
  };

  return (
    <div className="profile-layout">
      <Sidebar />

      <div className="profile-main">
        {/* TOPBAR */}
        <div className="profile-topbar">
          <div>
            <h1>Student Profile</h1>
            <p>Complete your study abroad application profile.</p>
          </div>

          <div className="profile-user">
            <div className="profile-avatar">
                {getInitials(user?.name)}
              </div>

            <div>
              <h4>{user?.name}</h4>
              <p>Student</p>
            </div>
          </div>
        </div>

        {/* PERSONAL DETAILS */}
        <div className="profile-section">
          <h2>Personal Details</h2>

          <div className="form-grid">
            <input
              type="text"
              placeholder="Full Name *"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              disabled={submitted}
            />

            <input
              type="number"
              placeholder="Age"
              name="age"
              value={formData.age}
              onChange={handleChange}
              disabled={submitted}
            />

            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              disabled={submitted}
            />

            <input
              type="text"
              placeholder="Aadhaar Number *"
              name="aadhaar"
              maxLength="12"
              value={formData.aadhaar}
              onChange={handleChange}
              disabled={submitted}
            />

            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              disabled={submitted}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="text"
              placeholder="Phone Number *"
              name="phone"
              maxLength="10"
              value={formData.phone}
              onChange={handleChange}
              disabled={submitted}
            />

            <input
              type="text"
              placeholder="Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              disabled={submitted}
            />

            {/* CITY */}
            <input
              type="text"
              placeholder="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              disabled={submitted}
            />

            {/* STATE */}
            <input
              type="text"
              placeholder="State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              disabled={submitted}
            />

            {/* COUNTRY */}
            <input
              type="text"
              placeholder="Country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              disabled={submitted}
            />
          </div>
        </div>

        {/* FAMILY DETAILS */}
        <div className="profile-section">
          <h2>Family Details</h2>

          <div className="form-grid">
            <input
              type="text"
              placeholder="Father's Name"
              name="fatherName"
              value={formData.fatherName}
              onChange={handleChange}
              disabled={submitted}
            />

            <input
              type="text"
              placeholder="Mother's Name"
              name="motherName"
              value={formData.motherName}
              onChange={handleChange}
              disabled={submitted}
            />

            <input
              type="text"
              placeholder="Parent Contact Number *"
              name="parentPhone"
              maxLength="10"
              value={formData.parentPhone}
              onChange={handleChange}
              disabled={submitted}
            />

            <input
              type="text"
              placeholder="Family Income"
              name="familyIncome"
              value={formData.familyIncome}
              onChange={handleChange}
              disabled={submitted}
            />
          </div>
        </div>

        {/* EDUCATION */}
        <div className="profile-section">
          <h2>Educational Details</h2>

          {/* 10TH */}
          <div className="education-card">
            <h3>10th Details</h3>

            <div className="form-grid">
              <input
                type="text"
                placeholder="School Name"
                name="tenthSchool"
                value={formData.tenthSchool}
                onChange={handleChange}
                disabled={submitted}
              />

              <input
                type="text"
                placeholder="Board"
                name="tenthBoard"
                value={formData.tenthBoard}
                onChange={handleChange}
                disabled={submitted}
              />

              <input
                type="text"
                placeholder="Percentage / CGPA *"
                name="tenthPercentage"
                value={formData.tenthPercentage}
                onChange={handleChange}
                disabled={submitted}
              />

              <select
                name="tenthYear"
                value={formData.tenthYear}
                onChange={handleChange}
                disabled={submitted}
              >
                <option value="">Passing Year</option>

                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 12TH */}
          <div className="education-card">
            <h3>12th Details</h3>

            <div className="form-grid">
              <input
                type="text"
                placeholder="School Name"
                name="twelfthSchool"
                value={formData.twelfthSchool}
                onChange={handleChange}
                disabled={submitted}
              />

              <input
                type="text"
                placeholder="Board"
                name="twelfthBoard"
                value={formData.twelfthBoard}
                onChange={handleChange}
                disabled={submitted}
              />

              <input
                type="text"
                placeholder="Percentage / CGPA *"
                name="twelfthPercentage"
                value={formData.twelfthPercentage}
                onChange={handleChange}
                disabled={submitted}
              />

              <select
                name="twelfthYear"
                value={formData.twelfthYear}
                onChange={handleChange}
                disabled={submitted}
              >
                <option value="">Passing Year</option>

                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* GRADUATION */}
          <div className="education-card">
            <h3>Graduation Details</h3>

            <div className="form-grid">
              <input
                type="text"
                placeholder="College Name"
                name="graduationCollege"
                value={formData.graduationCollege}
                onChange={handleChange}
                disabled={submitted}
              />

              <input
                type="text"
                placeholder="Degree"
                name="graduationDegree"
                value={formData.graduationDegree}
                onChange={handleChange}
                disabled={submitted}
              />

              <input
                type="text"
                placeholder="CGPA"
                name="graduationCGPA"
                value={formData.graduationCGPA}
                onChange={handleChange}
                disabled={submitted}
              />

              <select
                name="graduationYear"
                value={formData.graduationYear}
                onChange={handleChange}
                disabled={submitted}
              >
                <option value="">Passing Year</option>

                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* MASTERS */}
          <div className="education-card">
            <h3>Master's Details</h3>

            <div className="form-grid">
              <input
                type="text"
                placeholder="College Name"
                name="mastersCollege"
                value={formData.mastersCollege}
                onChange={handleChange}
                disabled={submitted}
              />

              <input
                type="text"
                placeholder="Degree"
                name="mastersDegree"
                value={formData.mastersDegree}
                onChange={handleChange}
                disabled={submitted}
              />

              <input
                type="text"
                placeholder="CGPA"
                name="mastersCGPA"
                value={formData.mastersCGPA}
                onChange={handleChange}
                disabled={submitted}
              />

              <select
                name="mastersYear"
                value={formData.mastersYear}
                onChange={handleChange}
                disabled={submitted}
              >
                <option value="">Passing Year</option>

                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* TOEFL */}
        <div className="profile-section">
          <h2>TOEFL Score</h2>

          <div className="form-grid">
            <input
              type="text"
              placeholder="TOEFL Score"
              name="toeflScore"
              value={formData.toeflScore}
              onChange={handleChange}
              disabled={submitted}
            />
          </div>
        </div>

        {/* DOCUMENTS */}
        <div className="profile-section">
          <h2>Upload Documents</h2>

          <div className="documents-grid">
            <div className="upload-box">
              <label>Aadhaar Card</label>

              <input
                type="file"
                name="aadhaarDoc"
                onChange={handleFileChange}
                disabled={submitted}
              />
            </div>

            <div className="upload-box">
              <label>10th Marksheet</label>

              <input
                type="file"
                name="tenthDoc"
                onChange={handleFileChange}
                disabled={submitted}
              />
            </div>

            <div className="upload-box">
              <label>12th Marksheet</label>

              <input
                type="file"
                name="twelfthDoc"
                onChange={handleFileChange}
                disabled={submitted}
              />
            </div>

            <div className="upload-box">
              <label>Graduation Documents</label>

              <input
                type="file"
                name="graduationDoc"
                onChange={handleFileChange}
                disabled={submitted}
              />
            </div>

            <div className="upload-box">
              <label>Master's Documents</label>

              <input
                type="file"
                name="mastersDoc"
                onChange={handleFileChange}
                disabled={submitted}
              />
            </div>

            <div className="upload-box">
              <label>Resume</label>

              <input
                type="file"
                name="resumeDoc"
                onChange={handleFileChange}
                disabled={submitted}
              />
            </div>

            <div className="upload-box">
              <label>SOP</label>

              <input
                type="file"
                name="sopDoc"
                onChange={handleFileChange}
                disabled={submitted}
              />
            </div>
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          className="save-btn"
          onClick={handleSave}
          disabled={submitted}
        >
          {submitted ? "Profile Submitted" : "Submit Profile"}
        </button>
      </div>
    </div>
  );
}

export default Profile;