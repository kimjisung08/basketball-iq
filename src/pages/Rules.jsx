import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { rulesData } from "../data/rulesData";
import { addHistory } from "../utils/historyManager";
import { saveProgress } from "../utils/progressManager";

export default function Rules() {
  const [selectedRule, setSelectedRule] =
    useState(rulesData[0]);

  useEffect(() => {
    addHistory("Rules Studied");
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black">
          Basketball Rules
        </h1>

        <p className="text-zinc-400 mt-2">
          Learn the essential basketball rules.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Rule List */}
        <div className="space-y-4">
          {rulesData.map((rule) => (
            <button
              key={rule.id}
              onClick={() => {

                setSelectedRule(rule);

                saveProgress(
                  "rules",
                  rule.id
                );

              }}
              className={`
                w-full
                text-left
                p-4
                rounded-2xl
                transition
                ${
                  selectedRule.id === rule.id
                    ? "bg-orange-500"
                    : "bg-zinc-900 hover:bg-zinc-800"
                }
              `}
            >
              {rule.title}
            </button>
          ))}
        </div>

        {/* Rule Detail */}
        <motion.div
          key={selectedRule.id}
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
          <h2 className="text-3xl font-bold mb-4">
            {selectedRule.title}
          </h2>

          <p className="text-lg text-zinc-300">
            {selectedRule.description}
          </p>

          <div
            className="
              mt-8
              h-64
              rounded-2xl
              bg-gradient-to-br
              from-orange-500
              to-orange-700
              flex
              items-center
              justify-center
              text-6xl
            "
          >
            🏀
          </div>
        </motion.div>
      </div>
    </div>
  );
}