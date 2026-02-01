import "./BrowserStats.css";

const browsers = [
  { name: "Google Chrome", value: 65, color: "#22c55e" },
  { name: "Mozilla Firefox", value: 20, color: "#f97316" },
  { name: "Safari", value: 10, color: "#0ea5e9" },
  { name: "Microsoft Edge", value: 5, color: "#6366f1" },
];

function BrowserStats() {
  return (
    <div className="browser-card">
      <h3>Browser Usage</h3>

      {browsers.map((browser) => (
        <div key={browser.name} className="browser-row">
          <div className="browser-top">
            <span>{browser.name}</span>
            <span>{browser.value}%</span>
          </div>

          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{
                width: `${browser.value}%`,
                background: browser.color,
              }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BrowserStats;
