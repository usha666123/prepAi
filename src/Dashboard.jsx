
import StatCard from "./components/StatCard";
import ReadinessScore from "./components/ReadinessScore";
import SkillProgress from "./components/SkillProgress";
import RecentInterviews from "./components/RecentInterviews";

const Dashboard = () => {
  return (
    <div>
      
      <div >
      <div >
        AI Interview
      </div>

      <nav >
        <Link to="./dashboard">Dashboard</Link>
        <Link  to="./interview">Mock Interview</Link>
        <Link  to="./history">History</Link>
        <Link  to="./profile">Profile</Link>
      </nav>
    </div>

      <div >
        <h1 >
          Dashboard
        </h1>

        <div >
          <StatCard title="Total Interviews" value="24" />
          <StatCard title="Average Score" value="76%" />
          <StatCard title="Strongest Skill" value="HR" />
          <StatCard title="Weak Area" value="System Design" />
        </div>

        <div >
          <ReadinessScore />
          <SkillProgress />
        </div>

        <RecentInterviews />
      </div>

    </div>
  );
};

export default Dashboard;
