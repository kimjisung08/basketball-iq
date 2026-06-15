import { useState } from "react";

import BasketballCourt from "../components/BasketballCourt";
import { tacticsData } from "../data/tacticsData";

export default function Tactics() {
  const [selectedTactic, setSelectedTactic] =
    useState(tacticsData[0]);

  const [playAnimation, setPlayAnimation] =
    useState(false);

  function playTactic() {
    setPlayAnimation(false);

    setTimeout(() => {
      setPlayAnimation(true);
    }, 50);
  }

  return (
    <div className="space-y-8">
      <h1
        className="
        text-4xl
        font-black
        "
      >
        NBA Tactical Board
      </h1>

      <div
        className="
        flex
        gap-4
        flex-wrap
        "
      >
        {tacticsData.map((tactic) => (
          <button
            key={tactic.id}
            onClick={() => {
              setSelectedTactic(tactic);
              setPlayAnimation(false);
            }}
            className={`
              px-5
              py-3
              rounded-xl
              transition

              ${
                selectedTactic.id === tactic.id
                  ? "bg-orange-500"
                  : "bg-zinc-800 hover:bg-zinc-700"
              }
            `}
          >
            {tactic.name}
          </button>
        ))}
      </div>

      <BasketballCourt
        selectedTactic={selectedTactic}
        playAnimation={playAnimation}
      />

      <div
        className="
        bg-zinc-900
        p-6
        rounded-3xl
        "
      >
        <h2
          className="
          text-2xl
          font-bold
          mb-4
          "
        >
          {selectedTactic.name}
        </h2>

        <p className="text-zinc-300">
          {selectedTactic.description}
        </p>

        <button
          onClick={playTactic}
          className="
          mt-6
          bg-orange-500
          px-6
          py-3
          rounded-xl
          font-bold
          "
        >
          ▶ Run Play
        </button>
      </div>
    </div>
  );
}