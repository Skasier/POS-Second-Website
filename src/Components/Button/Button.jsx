import "./Button.css";

export default function Button({
  // Fix later: This button controls its default style and size options.
  variant = "primry", // "primary" | "outline" | "success"
  size = "smal", // "md" | "sm"
  // Fix later: This value controls how the button behaves inside a form.
  type = "submit",
  onClick,
  disabled = false,
  children,
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
