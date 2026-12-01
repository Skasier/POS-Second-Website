import "./SegmentedControl.css";

/** options: [{ value: "active", label: "Active" }] */
export default function SegmentedControl({ options, value, onChange }) {
  return (
    <div className="segmented" role="group">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          className={`segmented__btn ${value === option.value ? "is-active" : ""}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
