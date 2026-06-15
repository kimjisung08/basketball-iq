import { useState } from "react";
import { scenarioQuestions } from "../data/scenarioQuestions";
import { useUser } from "../context/UserContext";

export default function ScenarioQuiz() {
  const { userData, setUserData } =
    useUser();

  const [current, setCurrent] =
    useState(0);

  const [score, setScore] =
    useState(0);

  const [finished, setFinished] =
    useState(false);

  const question =
    scenarioQuestions[current];

  function handleAnswer(option) {
    let newScore = score;

    if (option === question.answer) {
      newScore += 20;
      setScore(newScore);
    }

    if (
      current ===
      scenarioQuestions.length - 1
    ) {
      setUserData({
        ...userData,
        exp:
          userData.exp +
          Math.floor(newScore / 2),
      });

      setFinished(true);
      return;
    }

    setCurrent(current + 1);
  }

  if (finished) {
    return (
      <div className="bg-zinc-900 p-8 rounded-3xl">
        <h1 className="text-4xl font-black mb-4">
          Scenario Quiz Complete
        </h1>

        <p className="text-2xl">
          Score: {score}
        </p>

        <button
          onClick={() =>
            window.location.reload()
          }
          className="
          mt-6
          px-6
          py-3
          rounded-xl
          bg-orange-500
          "
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl">

      <h1 className="text-4xl font-black mb-8">
        Basketball IQ Scenarios
      </h1>

      <div className="bg-zinc-900 p-8 rounded-3xl">

        <p className="text-zinc-400 mb-4">
          Question {current + 1} /
          {scenarioQuestions.length}
        </p>

        <h2 className="text-2xl mb-8">
          {question.question}
        </h2>

        <div className="grid gap-4">

          {question.options.map(
            (option) => (
              <button
                key={option}
                onClick={() =>
                  handleAnswer(option)
                }
                className="
                p-4
                rounded-xl
                bg-zinc-800
                hover:bg-orange-500
                transition
                "
              >
                {option}
              </button>
            )
          )}

        </div>

      </div>

    </div>
  );
}