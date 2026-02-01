import StatCard from "../components/StatCard";
import "./Dashboard.css";
import AnalyticsChart from "../components/AnalyticsChart";
import BrowserStats from "../components/BrowserStats";

function Dashboard() {
    return (
        <div className="dashboard">
            <h2>Email Reports</h2>

            <div className="stats-grid">
                <StatCard
                    title="Total Users"
                    value="50,545"
                    icon="👥"
                    color="#4f46e5"
                />
                <StatCard
                    title="Emails Sent"
                    value="25,000"
                    icon="📧"
                    color="#0ea5e9"
                />
                <StatCard
                    title="Emails Opened"
                    value="20,354"
                    icon="📬"
                    color="#22c55e"
                />
                <StatCard
                    title="Clicked"
                    value="12,422"
                    icon="🖱️"
                    color="#f97316"
                />
                <StatCard
                    title="Unsubscribed"
                    value="6,248"
                    icon="❌"
                    color="#ef4444"
                />
                <StatCard
                    title="Bounced"
                    value="2,047"
                    icon="⚠️"
                    color="#64748b"
                />
            </div>

            <div className="analytics-section">
                <AnalyticsChart />
                <BrowserStats />
            </div>

        </div>
    );
}

export default Dashboard;
