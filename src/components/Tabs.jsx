export default function Tabs({ tabs, active, onChange }) {
  return tabs.map((tab) => (
    <button
      key={tab.key}
      className={active === tab.key ? "tab-btn active" : "tab-btn"}
      onClick={() => onChange(tab.key)}
    >
      {tab.label}
    </button>
  ));
}