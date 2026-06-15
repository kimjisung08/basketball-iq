import { useUser } from "../context/UserContext";

export default function Coach() {
  const { userData } = useUser();

  let strength = "Getting Started";
  let weakness = "Basketball Basics";
  let recommendation =
    "Start learning Rules section.";

  if (userData.quizBestScore >= 80) {
    strength = "Basketball Knowledge";
  }

  if (userData.gameBestScore >= 300) {
    strength = "Shot Timing";
  }

  if (userData.quizBestScore < 60) {
    weakness = "Basketball Rules";
    recommendation =
      "Complete more quizzes and review Rules.";
  }

  if (userData.gameBestScore < 200) {
    weakness = "Reaction Timing";
    recommendation =
      "Play Shot Timing Challenge more often.";
  }

  return (
    <div className="space-y-8">

      <h1 className="text-4xl font-black">
        AI Coach
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-green-600 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-3">
            Strength
          </h2>

          <p className="text-2xl">
            {strength}
          </p>
        </div>

        <div className="bg-red-600 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-3">
            Need Improvement
          </h2>

          <p className="text-2xl">
            {weakness}
          </p>
        </div>

        <div className="bg-orange-500 p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-3">
            Recommendation
          </h2>

          <p>
            {recommendation}
          </p>
        </div>

      </div>

      <div className="bg-zinc-900 p-8 rounded-3xl">

        <h2 className="text-2xl font-bold mb-4">
          Player Report
        </h2>

        <div className="space-y-3">

          <p>
            Level:
            {" "}
            {userData.level}
          </p>

          <p>
            EXP:
            {" "}
            {userData.exp}
          </p>

          <p>
            Quiz Best:
            {" "}
            {userData.quizBestScore}
          </p>

          <p>
            Game Best:
            {" "}
            {userData.gameBestScore}
          </p>

        </div>

      </div>

    </div>
  );
}