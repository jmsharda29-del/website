export default function SectionTitle({ title, sub, action, light }) {
  return (
    <div className={`section-title${light ? ' light' : ''}`}>
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {action}
    </div>
  );
}
