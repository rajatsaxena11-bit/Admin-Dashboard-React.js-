import "./StatCard.css";

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className="stat-left">
        <p className="stat-title">{title}</p>
        <h3>{value}</h3>
      </div>

      <div className="stat-icon" style={{ background: color }}>
        {icon}
      </div>
    </div>
  );
}

export default StatCard;
