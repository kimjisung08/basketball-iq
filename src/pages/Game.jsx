import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext";
import { addHistory } from "../utils/historyManager";

export default function Game() {
  const { userData, setUserData } = useUser();

  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1);

  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Shoot!");

  useEffect(() => {
    const interval = setInterval(() => {
      setPosition((prev) => {
        let next = prev + direction * 2;

        if (next >= 100) {
          setDirection(-1);
          return 100;
        }

        if (next <= 0) {
          setDirection(1);
          return 0;
        }

        return next;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [direction]);

  function shoot() {
    addHistory("Shot Timing Game");

    let points = 0;
    let result = "MISS";

    if (position >= 45 && position <= 55) {
      points = 100;
      result = "PERFECT";
    } else if (
      position >= 35 &&
      position <= 65
    ) {
      points = 50;
      result = "GOOD";
    }

    const newScore = score + points;

    setScore(newScore);
    setMessage(result);

    if (
      newScore >
      userData.gameBestScore
    ) {
      setUserData({
        ...userData,
        gameBestScore: newScore,
        exp:
          userData.exp +
          Math.floor(points / 10),
      });
    }
  }

  return (
    <div className="max-w-3xl space-y-8">
      <h1 className="text-4xl font-black">
        Shot Timing Challenge
      </h1>

      <div className="bg-zinc-900 p-8 rounded-3xl">
        <div className="w-full h-8 bg-zinc-700 rounded-full relative overflow-hidden">
          <div
            className="absolute h-full w-4 bg-orange-500"
            style={{
              left: `${position}%`,
            }}
          />

          <div
            className="
            absolute
            left-1/2
            -translate-x-1/2
            h-full
            w-16
            bg-green-500/50
            "
          />
        </div>

        <div className="mt-6 text-center">
          <h2 className="text-3xl font-bold">
            {message}
          </h2>

          <p className="mt-4">
            Score: {score}
          </p>

          <p>
            Best: {userData.gameBestScore}
          </p>
        </div>

        <button
          onClick={shoot}
          className="
          mt-6
          w-full
          bg-orange-500
          py-4
          rounded-xl
          font-bold
          "
        >
          SHOOT
        </button>
      </div>
    </div>
  );
}