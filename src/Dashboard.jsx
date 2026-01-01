import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import StatCard from "./components/StatCard";
import SkillAnalytics from "./SkillAnalytics";
import ScoreTrend from "./ScoreTrend";

import "./Dashboard.css";

const Dashboard = () => {
  const [stats, setStats] = useState({ totalInterviews: 0, avgScore: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
    (async () => {
      const res = await axios.get("http://localhost:5000/api/interview/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data);
    })();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dash-wrapper">
      <header className="dash-navbar">
        <h1 className="dash-logo">AI Interview Hub</h1>

        <nav className="dash-navlinks">
          <Link to="/Interview">Start Interview</Link>
          <Link to="/History">History</Link>
        </nav>

        <button className="dash-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main className="dash-content">
        <section className="dash-stats">
          <StatCard title="Total Interviews" value={stats.totalInterviews} />
          <StatCard title="Average Score" value={`${stats.avgScore}%`} />
        </section>

        <section className="dash-charts">
          <div className="dash-chart-card">
            <h2>Skill Analytics</h2>
            <SkillAnalytics />
          </div>

          <div className="dash-chart-card">
            <h2>Score Trend</h2>
            <ScoreTrend />
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
