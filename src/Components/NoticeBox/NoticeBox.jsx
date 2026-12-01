import "./NoticeBox.css";

export default function NoticeBox({ title, children }) {
  return (
    <aside className="notice">
      <h3 className="notice__title">{title}</h3>
      {children}
    </aside>
  );
}
