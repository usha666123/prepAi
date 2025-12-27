import { Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Login from "./login";
import Signup from "./signup";

function App() {
  return (
    <div className="app-container">
      <nav>
        {/* Navigation */}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/signup">Signup</Link>
      </nav>

      {/* Routes setup */}
      <Routes>
        <Route path="/" element={<h2>Welcome to Prep AI</h2>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  );
}

export default App;
