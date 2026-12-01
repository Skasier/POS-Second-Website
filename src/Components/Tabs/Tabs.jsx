import "./Tabs.css";

/**
 * tabs: [{ id: "make", label: "Make a support request", badge: 2 }]
 */
export default function Tabs({ tabs, activeId, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={activeId === tab.id}
          className={`tabs__tab ${activeId === tab.id ? "is-active" : ""}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
          {tab.badge > 0 && <span className="tabs__badge">{tab.badge}</span>}
        </button>
      ))}
    </div>
  );
}
