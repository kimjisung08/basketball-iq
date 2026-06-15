export default function ProgressCard({
  title,
  progress,
}) {
  return (
    <div
      className="
      bg-zinc-900
      p-6
      rounded-2xl
      "
    >
      <div
        className="
        flex
        justify-between
        mb-3
        "
      >
        <h3 className="font-bold">
          {title}
        </h3>

        <span>
          {progress}%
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
          "
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}