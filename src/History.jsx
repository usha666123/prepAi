import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./History.css";
const History = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const fetchHistory = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/interview/history",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setHistory(res.data);
      } catch (err) {
        navigate("/login");
      }
    };

    fetchHistory();
  }, [navigate]);

return (
  <div className="history-container">
    <h2 className="history-header">Interview History</h2>

    {history.length === 0 ? (
      <p className="no-history">No interviews taken yet.</p>
    ) : (
      <div className="history-list">
        {history.map((interview) => (
          <Link
            key={interview._id}
            to={`/interview/${interview._id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="history-card">
              <p><b>Role:</b> {interview.role}</p>
              <p><b>Score:</b> {interview.score}</p>
              <p><b>Date:</b> {new Date(interview.createdAt).toLocaleDateString()}</p>
            </div>
          </Link>
        ))}
      </div>
    )}
  </div>
);

};

export default History;
