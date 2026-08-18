import Section from "../components/Section";
import Stat from "../components/Stat";

export default function AttendanceTab({ attendance }) {
  const { month, present, absent, leave, workingDays, recent } = attendance;
  return (
    <>
      <Section title="Attendance summary" subtitle={month}>
        <div className="stat-grid">
          <Stat label="Present" value={present} />
          <Stat label="Absent" value={absent} />
          <Stat label="Leave" value={leave} />
          <Stat label="Working days" value={workingDays} />
        </div>
      </Section>
      <Section title="Recent activity">
        <div className="attendance-list">
          {recent.map((r) => (
            <div key={r.date} className="attendance-row">
              <span>{r.date}</span>
              <span className={`status-pill status-${r.status.toLowerCase()}`}>{r.status}</span>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}