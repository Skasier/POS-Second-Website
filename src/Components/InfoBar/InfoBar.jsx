import "./InfoBar.css";

/** Grey bar with a dark left edge. `aside` is optional content on the right. */
export default function InfoBar({ size = "md", aside, children }) {
  return (
    <div className={`info-bar info-bar--${size}`}>
      <span className="info-bar__main">{children}</span>
      {aside && <span className="info-bar__aside">{aside}</span>}
    </div>
  );
}
