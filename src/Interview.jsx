import { useState } from "react";
import axios from "axios";

const Interview = () => {
  const [role, setRole] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [interviewId, setInterviewId] = useState(null);

  const token = localStorage.getItem("token");

  const startInterview = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/interview/start",
        { role },
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ FIXED
          },
        }
      );

      setInterviewId(res.data.interviewId);
      setQuestion(res.data.question);
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Failed to start interview");
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      alert("Answer cannot be empty");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/interview/answer",
        { interviewId, answer },
        {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ FIXED
          },
        }
      );

      setAnswer(""); // clear AFTER submit
      setQuestion(res.data.nextQuestion);
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Answer submission failed");
    }
  };

  return (
    <div>
      {!question ? (
        <>
          <input
            placeholder="Role (Frontend / Backend / HR)"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <button onClick={startInterview}>Start Interview</button>
        </>
      ) : (
        <>
          <h3>{question}</h3>
          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button onClick={submitAnswer}>Submit</button>
        </>
      )}
    </div>
  );
};

export default Interview;