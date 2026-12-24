// Slider + number box, kept in sync.
// Rupee amounts (fields with a ₹ prefix) show Indian commas, e.g. 10,00,000.
const inr = (v) => (v === '' ? '' : Number(v).toLocaleString('en-IN'));

export default function Field({ id, label, value, onChange, min, max, step = 1, prefix, suffix }) {
  const clamp = (v) => Math.min(max, Math.max(min, v));
  const money = prefix === '₹';
  return (
    <div className="field">
      <div className="field-head">
        <label htmlFor={id}>{label}</label>
        <span className="field-box">
          {prefix && <span>{prefix}</span>}
          <input
            id={id}
            {...(money
              ? {
                  type: 'text',
                  inputMode: 'numeric',
                  value: inr(value),
                  onChange: (e) => {
                    const d = e.target.value.replace(/\D/g, '').slice(0, 9);
                    onChange(d === '' ? '' : Number(d));
                  },
                  onBlur: () => onChange(clamp(Number(value) || min)),
                }
              : {
                  type: 'number',
                  inputMode: 'decimal',
                  value,
                  min,
                  max,
                  step,
                  onChange: (e) => onChange(e.target.value === '' ? '' : Number(e.target.value)),
                  onBlur: (e) => onChange(clamp(Number(e.target.value) || min)),
                })}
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
