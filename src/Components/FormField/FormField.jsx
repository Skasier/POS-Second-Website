import "./FormField.css";

/**
 * Wraps any input with a label, optional hint/counter and error message.
 * Give the inner control className="form-control" to pick up the shared styles.
 */
export default function FormField({
  id,
  label,
  required = false,
  hint,
  hintAlign = "right", // "left" | "right"
  error,
  grow = false,
  children,
}) {
  return (
    <div className={`field ${grow ? "field--grow" : ""}`}>
      <label className="field__label" htmlFor={id}>
        {label} {required && <span className="field__req">*</span>}
      </label>
      {children}
      {hint && (
        <span className={`field__hint field__hint--${hintAlign}`}>{hint}</span>
      )}
      {error && (
        <span className="field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
