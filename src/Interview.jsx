import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Interview.css";
const Interview = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [interviewId, setInterviewId] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [level, setLevel] = useState("");

  const token = localStorage.getItem("token");

  const startInterview = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/interview/start",
        { role,level },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setInterviewId(res.data.interviewId);
      setQuestion(res.data.question);
    } catch {
      alert("Failed to start interview");
    }
  };

const submitAnswer = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/interview/answer",
      { interviewId, answer },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setAnswer("");

    if (res.data.completed) {
      if(!res.data.interviewId){
        alert("Interview ID missing for summary");
        return;
      }
      else {
        navigate(`/summary/${res.data.interviewId}`);
      }
      return ;
    } else {
      setQuestion(res.data.nextQuestion);
    }
  } catch (error) {
    alert("Answer submission failed");
  }
};




  if (!question && interviewId) {
    return <h3>🎉 Interview Completed!</h3>;
  }

return (
  <div className="interview-wrapper">
    <div className="interview-card">
      {!question ? (
        <>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="">Select Role</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="HR">HR</option>
          </select>

          <select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">Select Level</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <button onClick={startInterview}>Start Interview</button>
        </>
      ) : (
        <>
          <h3>{question}</h3>
          
          <textarea
            rows="4"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />

          <button onClick={submitAnswer}>Submit</button>

          {feedback && (
            <div className="interview-feedback">
              <strong>AI Feedback:</strong> {feedback}
            </div>
          )}
        </>
      )}
    </div>
  </div>
);

};

export default Interview;
