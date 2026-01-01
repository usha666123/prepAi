import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ScoreTrend = () => {
  const [data, setData] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get(
        "http://localhost:5000/api/interview/history",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const trend = res.data.map((i, index) => ({
        interview: index + 1,
        score: i.score,
      }));

      setData(trend);
    };

    fetchData();
  }, []);

  return (
    <div style={{ height: 300 }}>
      <h3>Score Trend</h3>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <XAxis dataKey="interview" />
          <YAxis />
          <Tooltip />
          <Line dataKey="score" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreTrend;
