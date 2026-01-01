import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./interviewDetails.css";
const InterviewDetails = () => {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchInterview = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/interview/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setInterview(res.data);
    };

    fetchInterview();
  }, []);

  if (!interview) return <p>Loading...</p>;

return (
  <div className="details-wrapper">
    <div className="details-header">
      <h2>{interview.role} Interview</h2>
      <p><b>Date:</b> {new Date(interview.createdAt).toLocaleString()}</p>
      <p><b>Total Score:</b> {interview.score}</p>
    </div>

    <hr />

    {interview.questions.map((q, index) => (
      <div className="q-block" key={index}>
        <h4>Q{index + 1}: {q}</h4>
        <p><b>Your Answer:</b> {interview.answers[index]}</p>
        <p><b>Feedback:</b> {interview.feedback[index]}</p>
      </div>
    ))}
  </div>
);

};

export default InterviewDetails;
