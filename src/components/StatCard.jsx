const StatCard = ({ title, value }) => (
  <div className="card">
    <p style={{ color: "#666", fontSize: "14px" }}>{title}</p>
    <h2 style={{ marginTop: "8px" }}>{value}</h2>
  </div>
);

export default StatCard;
