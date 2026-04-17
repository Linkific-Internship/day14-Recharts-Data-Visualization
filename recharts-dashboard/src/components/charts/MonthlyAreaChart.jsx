import { AreaChart, Area, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const mockMonthly = [
  { month: "Jan", revenue: 100 },
  { month: "Feb", revenue: 150 },
  { month: "Mar", revenue: 180 },
  { month: "Apr", revenue: 220 },
];

export default function MonthlyAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={mockMonthly}>
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip formatter={(value) => [`₹${value}`, "Revenue"]} />
        <Legend />
        <Area type="monotone" dataKey="revenue" stroke="#8b5cf6" fill="#a78bfa" />
      </AreaChart>
    </ResponsiveContainer>
  );
}