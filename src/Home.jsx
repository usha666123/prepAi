
// import Hero from "./components/Hero";
// import HowItWorks from "./components/HowItWorks";
// import Features from "./components/Features";
// import CTA from "./components/CTA";
import { Link } from "react-router-dom";
import "./Home.css";
const steps = [
  {
    title: "Choose Role",
    desc: "Select your target role, experience level, and skills."
  },
  {
    title: "AI Mock Interview",
    desc: "Answer AI-generated technical and HR questions."
  },
  {
    title: "Instant Feedback",
    desc: "Get AI scores on clarity, correctness, and confidence."
  }
];
const features = [
  "AI-Generated Interview Questions",
  "Real-Time NLP Feedback",
  "Voice-Based Interview Simulation",
  "Resume-Based Question Matching",
  "Skill-Wise Performance Analytics",
  "FAANG-Style Model Answers"
];


const Home = () => {
  return (
    <section >
      <div >
        <h1 >
          Crack Interviews with
          <span> AI-Powered </span>
          Mock Interviews
        </h1>

        <p >
          Practice real interview questions, get instant AI feedback,
          and track your progress like FAANG candidates.
        </p>

        <nav>
                <Link to="/login">Login</Link> |{" "}
                <Link to="/signup">Signup</Link>
              </nav>
      </div>
    <div>
      <h2 >
        How It Works
      </h2>

      <div className="steps-container">
        {steps.map((step, index) => (
          <div
            key={index}
            className="steps-card"
          >
            <div >
              {index + 1}
            </div>
            <h3 >
              {step.title}
            </h3>
            <p >{step.desc}</p>
          </div>
        ))}
      </div>
      </div>
      <h2 >
        Why This Platform?
      </h2>

      <div className="features-container">
        {features.map((feature, index) => (
          <div
            key={index}
            className="feature-card"
            >
            <p>{feature}</p>
          </div>
        ))}
      </div>
      <h2>
        Ready to Crack Your  Interview?
      </h2>

      <p>
        Practice smarter. Get AI feedback. Get hired.
      </p>

    </section>
  );
};


export default Home;
