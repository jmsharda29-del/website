// Slider + number box, kept in sync
export default function Field({ id, label, value, onChange, min, max, step = 1, prefix, suffix }) {
  const clamp = (v) => Math.min(max, Math.max(min, v));
  return (
    <div className="field">
      <div className="field-head">
        <label htmlFor={id}>{label}</label>
        <span className="field-box">
          {prefix && <span>{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
            onBlur={(e) => onChange(clamp(Number(e.target.value) || min))}
          />
          {suffix && <span>{suffix}</span>}
        </span>
      </div>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value === '' ? min : clamp(value)}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}
