import { RadarChart, PolarAngleAxis, PolarGrid, Radar, Legend, Tooltip, ResponsiveContainer } from "recharts";

const mockActivity = [
  { metric: "Page Views", score: 80 },
  { metric: "Clicks", score: 60 },
  { metric: "Signups", score: 40 },
  { metric: "Retention", score: 70 },
  { metric: "Sessions", score: 75 },
];

export default function ActivityRadarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={mockActivity}>
        <PolarAngleAxis dataKey="metric" />
        <PolarGrid />
        <Radar name="Activity" dataKey="score" stroke="#ec4899" fill="#f9a8d4" fillOpacity={0.6} />
        <Tooltip formatter={(value) => [value, "Score"]} />
        <Legend />
      </RadarChart>
    </ResponsiveContainer>
  );
}