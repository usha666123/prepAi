import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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
    <div>
      <h2>Interview History</h2>

      {history.length === 0 ? (
        <p>No interviews taken yet.</p>
      ) : (
        history.map((interview) => (
          <div
            key={interview._id}
            style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}
          >
            <p><strong>Role:</strong> {interview.role}</p>
            <p><strong>Score:</strong> {interview.score}</p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(interview.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default History;