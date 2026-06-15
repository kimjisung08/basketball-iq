import { getCurrentLevelXP } from "../utils/levelSystem";

export default function XPCard({
  level,
  exp,
}) {
  
  const progress =
    getCurrentLevelXP(exp);

  return (
    <div
      className="
      bg-zinc-900
      rounded-2xl
      p-5
      "
    >
      <div
        className="
        flex
        justify-between
        mb-3
      "
      >
        <h3>
          Level {level}
        </h3>

        <span>
          {exp}/100 XP
        </span>
      </div>

      <div
        className="
        h-3
        bg-zinc-700
        rounded-full
        overflow-hidden
      "
      >
        <div
          className="
          h-full
          bg-orange-500
          transition-all
          duration-500
        "
          style={{
            width:
              `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}