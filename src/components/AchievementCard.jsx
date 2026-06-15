export default function AchievementCard({
  achievement,
  unlocked,
}) {
  return (
    <div
      className={`
      p-5
      rounded-2xl
      border
      ${
        unlocked
          ? "border-orange-500 bg-orange-500/10"
          : "border-zinc-800 bg-zinc-900"
      }
      `}
    >
      <h3 className="font-bold text-lg">
        {achievement.title}
      </h3>

      <p className="text-zinc-400 text-sm">
        {achievement.description}
      </p>

      <div className="mt-3">
        {unlocked ? "🏆 Unlocked" : "🔒 Locked"}
      </div>
    </div>
  );
}