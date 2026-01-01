import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./logsign.css";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      // store token
      localStorage.setItem("token", res.data.token);

      // redirect to dashboard
      navigate("/Dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
     <div className="container">
    <form className="auth-form" onSubmit={handleLogin}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button type="submit">Login</button>
    </form>
    </div>
  );
};

export default Login;