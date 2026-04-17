import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const mockSales = [
  { month: "Jan", sales: 65 },
  { month: "Feb", "sales": 75 },
  { month: "Mar", "sales": 80 },
  { month: "Apr", "sales": 90 },
];

export default function SalesLineChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={mockSales}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip
          formatter={(value) => [`₹${value}`, "Sales"]}
          labelFormatter={(label) => `Month: ${label}`}
        />
        <Legend />
        <Line dataKey="sales" stroke="#3b82f6" />
      </LineChart>
    </ResponsiveContainer>
  );
}