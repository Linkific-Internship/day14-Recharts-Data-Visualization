import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

const mockUsers = [
  { platform: "Web", users: 1200 },
  { platform: "Mobile", users: 1800 },
  { platform: "Desktop", users: 600 },
];

export default function UserBarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={mockUsers}>
        <XAxis dataKey="platform" />
        <YAxis />
        <Tooltip formatter={(value) => [value, "Users"]} />
        <Legend />
        <Bar dataKey="users" fill="#10b981" />
      </BarChart>
    </ResponsiveContainer>
  );
}