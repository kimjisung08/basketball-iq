import { useEffect, useState } from "react";

export default function RecentActivity() {
  const [history, setHistory] =
    useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "studyHistory"
        )
      ) || [];

    setHistory(saved);
  }, []);

  return (
    <div
      className="
      bg-zinc-900
      rounded-2xl
      p-6
      "
    >
      <h2
        className="
        text-xl
        font-bold
        mb-4
      "
      >
        Recent Activity
      </h2>

      {history.length === 0 ? (
        <p
          className="
          text-zinc-500
        "
        >
          No activity yet
        </p>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            className="mb-2"
          >
            {item.title}
          </div>
        ))
      )}
    </div>
  );
}