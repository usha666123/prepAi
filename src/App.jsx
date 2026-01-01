import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./login";
import Signup from "./signup";
import Dashboard from "./Dashboard";
import Home from "./Home";
import Interview from "./Interview";
import History from "./History";
import InterviewDetails from "./InterviewDetails";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import InterviewSummary from "./InterviewSummary";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>}/>
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>}/>
      <Route path="*" element={<Navigate to="/" />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
      <Route path="/summary/:id" element={<ProtectedRoute><InterviewSummary /></ProtectedRoute>}/>
      <Route path="/interview" element={<ProtectedRoute><Interview /></ProtectedRoute>}/>
      <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>}/>
      <Route path="/interview/:id"element={<ProtectedRoute><InterviewDetails /></ProtectedRoute>}/>
    </Routes>
  );
};

export default App;