import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./AnalyticsChart.css";

const data = [
  { name: "Mon", sent: 4000, opened: 2400 },
  { name: "Tue", sent: 3000, opened: 1398 },
  { name: "Wed", sent: 2000, opened: 9800 },
  { name: "Thu", sent: 2780, opened: 3908 },
  { name: "Fri", sent: 1890, opened: 4800 },
  { name: "Sat", sent: 2390, opened: 3800 },
  { name: "Sun", sent: 3490, opened: 4300 },
];

function AnalyticsChart() {
  return (
    <div className="chart-card">
      <h3>Email Analytics</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sent"
            stroke="#4f46e5"
            strokeWidth={2}
          />
          <Line
            type="monotone"
            dataKey="opened"
            stroke="#22c55e"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AnalyticsChart;
