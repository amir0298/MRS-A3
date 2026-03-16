export default function StatCard({ label, value, hint }) {
  return (
    <div className="statCard">
      <div className="statValue">{value}</div>
      <div className="statLabel">{label}</div>
      {hint ? <div className="statHint">{hint}</div> : null}
    </div>
  )
}

