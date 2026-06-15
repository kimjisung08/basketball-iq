import { useState } from "react";
import { quizQuestions } from "../data/quizQuestions.js";
import { useUser } from "../context/UserContext.jsx";
import { calculateLevel } from "../utils/levelSystem.js";
import { addHistory } from "../utils/historyManager";
import { useNotification } from "../context/NotificationContext";

export default function Quiz() {

  const { userData, setUserData } =
    useUser();

  const { showNotification } =
    useNotification();

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [score, setScore] =
    useState(0);

  const [finished, setFinished] =
    useState(false);

  const currentQuestion =
    quizQuestions[currentIndex];

  function handleAnswer(option) {

    let newScore = score;

    if (
      option === currentQuestion.answer
    ) {
      newScore += 20;
      setScore(newScore);
    }

    if (
      currentIndex ===
      quizQuestions.length - 1
    ) {

      const newExp =
        userData.exp +
        Math.floor(newScore / 2);

      const updatedUser = {
        ...userData,

        exp: newExp,

        level:
          calculateLevel(newExp),

        quizBestScore:
          Math.max(
            userData.quizBestScore,
            newScore
          ),
      };

      setUserData(updatedUser);

      addHistory(
        "Quiz Completed"
      );

      if (newScore >= 80) {
        showNotification(
          "🏆 Quiz Master Achievement!"
        );
      }

      if (
        updatedUser.level >
        userData.level
      ) {
        showNotification(
          "⭐ Level Up!"
        );
      }

      setFinished(true);

      return;
    }

    setCurrentIndex(
      currentIndex + 1
    );
  }

  if (finished) {
    return (
      <div
        className="
        bg-zinc-900
        rounded-3xl
        p-10
        "
      >
        <h1
          className="
          text-4xl
          font-black
          mb-6
        "
        >
          Quiz Finished
        </h1>

        <p
          className="
          text-2xl
          mb-4
        "
        >
          Score: {score}
        </p>

        <p
          className="
          text-orange-500
          mb-6
        "
        >
          +{Math.floor(score / 2)} EXP Earned
        </p>

        <button
          onClick={() =>
            window.location.reload()
          }
          className="
          bg-orange-500
          px-5
          py-3
          rounded-xl
          "
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div
      className="
      max-w-3xl
      "
    >
      <h1
        className="
        text-4xl
        font-black
        mb-8
      "
      >
        Basketball IQ Quiz
      </h1>

      <div
        className="
        bg-zinc-900
        p-8
        rounded-3xl
      "
      >
        <div
          className="
          text-zinc-400
          mb-4
        "
        >
          Question {currentIndex + 1} /
          {quizQuestions.length}
        </div>

        <h2
          className="
          text-2xl
          mb-8
        "
        >
          {currentQuestion.question}
        </h2>

        <div
          className="
          grid
          gap-4
        "
        >
          {currentQuestion.options.map(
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