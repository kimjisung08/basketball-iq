import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import { positionsData } from "../data/positionsData";
import { addHistory } from "../utils/historyManager";
import { saveProgress } from "../utils/progressManager";

export default function Positions() {

  const [selectedPosition,
    setSelectedPosition] =
    useState(positionsData[0]);

  useEffect(() => {
    addHistory(
      "Position Learning"
    );
  }, []);

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-black">
          Position Learning
        </h1>

        <p className="text-zinc-400 mt-2">
          Learn every basketball position.
        </p>

      </div>

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Left Menu */}

        <div className="space-y-4">

          {positionsData.map(
            (position) => (

              <motion.button
                whileHover={{
                  scale: 1.03
                }}
                whileTap={{
                  scale: 0.97
                }}
                key={position.id}
                onClick={() => {

                    setSelectedPosition(
                    position
                  );

                  saveProgress(
                    "positions",
                    position.id
                  );
                }}
                className={`
                  w-full
                  text-left
                  p-4
                  rounded-2xl
                  transition

                  ${
                    selectedPosition.id ===
                    position.id
                      ? "bg-orange-500"
                      : "bg-zinc-900 hover:bg-zinc-800"
                  }
                `}
              >

                <div className="font-bold">
                  {position.position}
                </div>

                <div className="text-sm">
                  {position.name}
                </div>

              </motion.button>

            )
          )}

        </div>

        {/* Detail Card */}

        <motion.div
          key={selectedPosition.id}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.3,
          }}
          className="
            lg:col-span-2
            bg-zinc-900
            rounded-3xl
            p-8
          "
        >

          <div className="flex justify-between items-center">

            <div>

              <h2 className="text-5xl font-black text-orange-500">
                {selectedPosition.position}
              </h2>

              <h3 className="text-2xl mt-2">
                {selectedPosition.name}
              </h3>

            </div>

            <div
              className="
              text-5xl
              font-black
              text-orange-500
              "
            >
              {selectedPosition.rating}
            </div>

          </div>

          <div
            className="
            mt-6
            bg-zinc-800
            rounded-xl
            p-4
            "
          >
            <p className="text-zinc-400">
              NBA Example Player
            </p>

            <p className="text-xl font-bold mt-1">
              {selectedPosition.player}
            </p>
          </div>

          <p className="mt-6 text-lg">
            {selectedPosition.description}
          </p>

          <div className="mt-8">

            <h4 className="font-bold mb-4">
              Key Skills
            </h4>

            <div className="flex flex-wrap gap-3">

              {selectedPosition.skills.map(
                (skill) => (
                  <span
                    key={skill}
                    className="
                    px-4
                    py-2
                    rounded-full
                    bg-orange-500
                    "
                  >
                    {skill}
                  </span>
                )
              )}

            </div>

          </div>

          <div className="mt-8">

            <h4 className="font-bold mb-3">
              Overall Rating
            </h4>

            <div
              className="
              w-full
              h-4
              bg-zinc-800
              rounded-full
              overflow-hidden
              "
            >
              <motion.div
                initial={{
                  width: 0
                }}
                animate={{
                  width:
                    `${selectedPosition.rating}%`
                }}
                transition={{
                  duration: 0.8
                }}
                className="
                h-full
                bg-orange-500
                "
              />
            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
}