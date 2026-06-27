import { Routes, Route } from "react-router-dom";


import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import Universities from "./pages/Universities/Universities";
import Programs from "./pages/Programs/Programs";
import AddUniversity from "./pages/Admin/AddUniversity";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AddProgram from "./pages/Admin/AddProgram";
import AddAdmission from "./pages/Admin/AddAdmission";
import CloseAdmissions from "./pages/Admin/CloseAdmissions";
import AdmissionHistory from "./pages/Admin/AdmissionHistory";
import Profile from "./pages/Profile/Profile";
import Applications from "./pages/Applications/Applications";
import StudentApplications from "./pages/Admin/StudentApplications";
import ApplicationReview from "./pages/Admin/ApplicationReview";
import TrackApplications from "./pages/TrackApplications/TrackApplications";
import AdminAcceptedOffers from "./pages/Admin/AdminAcceptedOffers";


function App() {
  return (
    <Routes>

            <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

            {/* PROFILE */}
      
            <Route
              path="/profile"
              element={<Profile />}
            />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
  path="/universities"
  element={<Universities />}
/>
<Route
  path="/programs"
  element={<Programs />}
/>

<Route
  path="/admin/add-university"
  element={<AddUniversity />}
/>
<Route
  path="/admin"
  element={<AdminDashboard />}
/>
<Route
  path="/admin/add-program"
  element={<AddProgram />}
/>

<Route
  path="/admin/add-admission"
  element={<AddAdmission />}
/>
<Route
  path="/admin/close-admission"
  element={<CloseAdmissions />}
/>

<Route
  path="/admin/admission-history"
  element={<AdmissionHistory />}
/>

<Route
  path="/applications"
  element={<Applications />}
/>

<Route
  path="/admin/student-applications"
  element={<StudentApplications />}
/>

<Route
  path="/admin/review-applications"
  element={<ApplicationReview />}
/>

<Route
  path="/track-applications"
  element={<TrackApplications />}
/>

<Route
  path="/admin-accepted-offers"
  element={<AdminAcceptedOffers />}
/>

    </Routes>
  );

}

export default App;