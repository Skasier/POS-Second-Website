import "./Button.css";

export default function Button({
  variant = "primary", // "primary" | "outline"
  size = "md", // "md" | "sm"
  type = "button",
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
