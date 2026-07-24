import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import HRDashboard from "./pages/HRDashboard";
import Team from "./pages/Team";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackView from "./components/FeedbackView";
import SubmittedFeedbacks from "./pages/SubmittedFeedbacks";
import FeedbackDetails from "./pages/FeedbackDetails";
import FeedbackHistory from "./components/FeedbackHistory";
import Profile from "./pages/Profile.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";

export default function App() {
  return (
    <Routes>
      {/* Public Route */}

      <Route path="/" element={<Login />} />

      {/* Protected Routes */}

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<EmployeeDashboard />} />

        <Route path="/hr" element={<HRDashboard />} />
        <Route path="/team" element={<Team />} />
        <Route path="/feedback/new/:employeeId" element={<FeedbackForm />} />
        <Route path="/feedback/view/:employeeId" element={<FeedbackView />} />
        <Route path="/hr/feedbacks" element={<SubmittedFeedbacks />} />
        <Route path="/hr/feedback/:feedbackId" element={<FeedbackDetails />} />
        <Route path="/feedback/history" element={<FeedbackHistory />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}
