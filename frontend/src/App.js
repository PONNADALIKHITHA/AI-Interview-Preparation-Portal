import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

// Coding
import CodingPractice from "./pages/CodingPractice";
import CodingQuestion from "./pages/CodingQuestion";
import AddCodingQuestion from "./pages/AddCodingQuestion";

// Aptitude
import Aptitude from "./pages/Aptitude";
import AptitudeQuiz from "./pages/AptitudeQuiz";
import AddAptitudeQuestion from "./pages/AddAptitudeQuestion";

// Resume
import ResumeAnalyzer from "./pages/ResumeAnalyzer";

// Mock Interview
import MockInterview from "./pages/MockInterview";
import AddInterviewQuestion from "./pages/AddInterviewQuestion";

// Others
import Profile from "./pages/Profile";
import Progress from "./pages/Progress";
import Leaderboard from "./pages/Leaderboard";
import Admin from "./pages/Admin";

function App() {
  return (
    <Router>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Coding */}
        <Route path="/coding" element={<CodingPractice />} />
        <Route path="/coding-question" element={<CodingQuestion />} />
        <Route
          path="/add-coding-question"
          element={<AddCodingQuestion />}
        />

        {/* Aptitude */}
        <Route path="/aptitude" element={<Aptitude />} />
        <Route
          path="/aptitude-quiz/:category"
          element={<AptitudeQuiz />}
        />
        <Route
          path="/add-aptitude-question"
          element={<AddAptitudeQuestion />}
        />

        {/* Resume */}
        <Route path="/resume" element={<ResumeAnalyzer />} />

        {/* Mock Interview */}
        <Route path="/mock" element={<MockInterview />} />
        <Route
          path="/add-interview-question"
          element={<AddInterviewQuestion />}
        />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

        {/* Progress */}
        <Route path="/progress" element={<Progress />} />

        {/* Leaderboard */}
        <Route path="/leaderboard" element={<Leaderboard />} />

        {/* Admin */}
        <Route path="/admin" element={<Admin />} />

      </Routes>
    </Router>
  );
}

export default App;