import "./Button.css";

export default function Button({
  variant = "primary", // "primary" | "outline"
  size = "md", // "md" | "sm"
  type = "button",
  onClick,
  children,
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
