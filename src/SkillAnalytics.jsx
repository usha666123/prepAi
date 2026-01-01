import { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const SkillAnalytics = () => {
  const [data, setData] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAnalytics = async () => {
      const res = await axios.get(
        "http://localhost:5000/api/interview/analytics/skills",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setData(res.data);
    };

    fetchAnalytics();
  }, []);

  return (
    <div style={{ height: 300 }}>
      <h3>Skill-wise Performance</h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="role" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="avgScore" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SkillAnalytics;
