import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { useUser } from "../context/UserContext";
import { getProgress } from "../utils/progressManager";

export default function Analysis() {

  const { userData } =
    useUser();

  const progress =
    getProgress();

  const learningData = [
    {
      name: "Rules",
      value:
        progress.rules?.length || 0,
    },
    {
      name: "Positions",
      value:
        progress.positions?.length || 0,
    },
    {
      name: "Tactics",
      value:
        progress.tactics?.length || 0,
    },
  ];

  const scoreData = [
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
  ];

  const COLORS = [
    "#f97316",
    "#22c55e",
    "#3b82f6",
  ];

  return (
    <div className="space-y-8">

      <h1
        className="
        text-4xl
        font-black
        "
      >
        Learning Analysis
      </h1>

      {/* Stats */}

      <div
        className="
        grid
        md:grid-cols-4
        gap-5
        "
      >

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          <h3 className="text-zinc-400">
            Level
          </h3>

          <p
            className="
            text-3xl
            font-bold
            text-orange-500
            "
          >
            {userData.level}
          </p>
        </div>

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          <h3 className="text-zinc-400">
            EXP
          </h3>

          <p
            className="
            text-3xl
            font-bold
            "
          >
            {userData.exp}
          </p>
        </div>

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          <h3 className="text-zinc-400">
            Quiz Best
          </h3>

          <p
            className="
            text-3xl
            font-bold
            "
          >
            {userData.quizBestScore}
          </p>
        </div>

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          <h3 className="text-zinc-400">
            Game Best
          </h3>

          <p
            className="
            text-3xl
            font-bold
            "
          >
            {userData.gameBestScore}
          </p>
        </div>

      </div>

      {/* Bar Chart */}

      <div
        className="
        bg-zinc-900
        rounded-3xl
        p-6
        "
      >

        <h2
          className="
          text-2xl
          font-bold
          mb-6
          "
        >
          Best Scores
        </h2>

        <div className="h-80">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <BarChart
              data={scoreData}
            >

              <XAxis
                dataKey="name"
              />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="score"
                fill="#f97316"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Pie Chart */}

      <div
        className="
        bg-zinc-900
        rounded-3xl
        p-6
        "
      >

        <h2
          className="
          text-2xl
          font-bold
          mb-6
          "
        >
          Learning Distribution
        </h2>

        <div className="h-80">

          <ResponsiveContainer
            width="100%"
            height="100%"
          >

            <PieChart>

              <Pie
                data={learningData}
                dataKey="value"
                nameKey="name"
                outerRadius={120}
              >

                {learningData.map(
                  (
                    entry,
                    index
                  ) => (

                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index %
                          COLORS.length
                        ]
                      }
                    />

                  )
                )}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}