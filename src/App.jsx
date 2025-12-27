import { Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Home from "./Home";

import Login from "./login";
import Signup from "./signup";

function App() {
  return (
    <div className="app-container">
      
      {/* <nav>
        
        <Link to="/login">Login</Link> |{" "}
        <Link to="/signup">Signup</Link>
      </nav> */}

      {/* Routes setup */}
      <Routes>
        <Route path="/" element={<Home />} />
       
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  );
}

export default App;
