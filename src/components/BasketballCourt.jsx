import { motion } from "framer-motion";

export default function BasketballCourt({
  selectedTactic,
  playAnimation,
}) {
  if (!selectedTactic) return null;

  return (
    <div
      className="
      relative
      w-full
      h-[700px]
      bg-[#d88c4a]
      rounded-3xl
      overflow-hidden
      border-4
      border-orange-700
      "
    >
      {/* 공격 방향 표시 */}
      <div
        className="
        absolute
        top-4
        right-6
        text-white
        font-bold
        text-xl
        z-50
        "
      >
        🏀 ATTACK →
      </div>

      {/* 골대 */}
      <div
        className="
        absolute
        right-3
        top-1/2
        -translate-y-1/2
        w-4
        h-20
        bg-red-600
        rounded
        "
      />

      {/* 페인트존 */}
      <div
        className="
        absolute
        right-0
        top-1/2
        -translate-y-1/2
        w-32
        h-56
        border-4
        border-white
        "
      />

      {/* 3점라인 */}
      <div
        className="
        absolute
        right-10
        top-1/2
        -translate-y-1/2
        w-[260px]
        h-[420px]
        border-4
        border-white
        rounded-l-full
        "
      />

      {/* 공격 선수 */}
      {selectedTactic.offense.map(
        (player) => (
          <motion.div
            key={player.id}
            initial={{
              left: `${player.start.x}%`,
              top: `${player.start.y}%`,
            }}
            animate={
              playAnimation
                ? {
                    left: `${player.end.x}%`,
                    top: `${player.end.y}%`,
                  }
                : {}
            }
            transition={{
              duration: 3,
            }}
            className="
            absolute
            w-12
            h-12
            rounded-full
            bg-blue-600
            text-white
            flex
            items-center
            justify-center
            font-bold
            "
          >
            {player.label}
          </motion.div>
        )
      )}

      {/* 수비 선수 */}
      {selectedTactic.defense.map(
        (player) => (
          <motion.div
            key={player.id}
            initial={{
              left: `${player.start.x}%`,
              top: `${player.start.y}%`,
            }}
            animate={
              playAnimation
                ? {
                    left: `${player.end.x}%`,
                    top: `${player.end.y}%`,
                  }
                : {}
            }
            transition={{
              duration: 3,
            }}
            className="
            absolute
            w-12
            h-12
            rounded-full
            bg-red-600
            text-white
            flex
            items-center
            justify-center
            font-bold
            "
          >
            D
          </motion.div>
        )
      )}

      {/* 공 */}
      <motion.div
        initial={{
          left: `${selectedTactic.ball.start.x}%`,
          top: `${selectedTactic.ball.start.y}%`,
        }}
        animate={
          playAnimation
            ? {
                left: `${selectedTactic.ball.pass.x}%`,
                top: `${selectedTactic.ball.pass.y}%`,
              }
            : {}
        }
        transition={{
          duration: 1.5,
        }}
        className="
        absolute
        w-8
        h-8
        rounded-full
        bg-orange-500
        border-2
        border-black
        z-50
        "
      />

      {/* 패스 라인 */}
      <svg
        className="
        absolute
        inset-0
        w-full
        h-full
        pointer-events-none
        "
      >
        <line
          x1="15%"
          y1="50%"
          x2="45%"
          y2="50%"
          stroke="yellow"
          strokeWidth="4"
          strokeDasharray="10 10"
        />
      </svg>
    </div>
  );
}