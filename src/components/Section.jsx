export default function Section({ title, subtitle, children, className = "" }) {
  return (
    <div className={`section ${className}`}>
      {title && <h3>{title}</h3>}
      {subtitle && <p>{subtitle}</p>}
      {children}
    </div>
  );
}