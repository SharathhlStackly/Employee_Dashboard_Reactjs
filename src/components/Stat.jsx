export default function Stat({ label, value }) {
  return (
    <div className="stat-box">
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  );
}