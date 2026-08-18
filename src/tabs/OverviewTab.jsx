import Section from "../components/Section";
import Detail from "../components/Detail";

export default function OverviewTab({ data }) {
  return (
    <Section title="Employee details">
      <div className="detail-grid">
        <Detail label="Email" value={data.email} />
        <Detail label="Phone" value={data.phone} />
        <Detail label="Department" value={data.department} />
        <Detail label="Location" value={data.location} />
        <Detail label="Manager" value={data.manager} />
        <Detail label="Joined" value={data.joined} />
      </div>
      <div className="skills">
        {data.skills.map((s) => (
          <span key={s} className="skill-pill">{s}</span>
        ))}
      </div>
    </Section>
  );
}