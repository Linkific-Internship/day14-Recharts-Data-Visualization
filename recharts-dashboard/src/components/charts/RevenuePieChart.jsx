import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const mockRevenue = [
  { region: "India", revenue: 40 },
  { region: "USA", revenue: 30 },
  { region: "EU", revenue: 20 },
  { region: "Others", revenue: 10 },
];

const colors = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

export default function RevenuePieChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={mockRevenue}
          dataKey="revenue"
          nameKey="region"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
        >
          {mockRevenue.map((_, index) => (
            <Cell key={index} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`${value}%`, "Revenue Share"]} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}