import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function StatsChart({
  userData,
}) {
  const data = [
    {
      name: "Quiz",
      score:
        userData.quizBestScore,
    },

    {
      name: "Game",
      score:
        userData.gameBestScore,
    },

    {
      name: "EXP",
      score:
        userData.exp,
    },
  ];

  return (
    <div
      className="
      bg-zinc-900
      p-6
      rounded-3xl
      h-[400px]
      "
    >
      <h2
        className="
        text-2xl
        font-bold
        mb-6
        "
      >
        Performance Chart
      </h2>

      <ResponsiveContainer
        width="100%"
        height="85%"
      >
        <BarChart data={data}>
          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="score"
            fill="#f97316"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}