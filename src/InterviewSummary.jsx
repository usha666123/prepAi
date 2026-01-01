import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./interviewSummary.css";
const InterviewSummary = () => {
  const { id } = useParams();
  if(!id) return <p>No interview ID provided</p>;
  const navigate = useNavigate();
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/interview/summary/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setSummary(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load interview summary");
      }
    };

    fetchSummary();
  }, []);

  if (error) return <p>{error}</p>;
  if (!summary) return <p>Summary loading...</p>;

return (
  <div className="summary-wrapper">
    <div className="summary-card">
      <h2>Interview Summary</h2>

      <p><b>Role:</b> {summary.role}</p>
      <p><b>Level:</b> {summary.level}</p>
      <p><b>Total Questions:</b> {summary.totalQuestions}</p>
      <p><b>Answered:</b> {summary.answered}</p>
      <p><b>Average Score:</b> {summary.avgScore}/10</p>

      <hr />

      <p><b>Strengths:</b> {summary.strengths}</p>
      <p><b>Improvements:</b> {summary.improvements}</p>

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  </div>
);

};

export default InterviewSummary;
