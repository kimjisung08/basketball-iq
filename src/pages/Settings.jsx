import { useTheme } from "../context/ThemeContext";
import { useUser } from "../context/UserContext";
import { exportUserData } from "../utils/exportData";

export default function Settings() {
  const {
    darkMode,
    setDarkMode,
  } = useTheme();

  const {
    userData,
    setUserData,
  } = useUser();

  function resetProgress() {
    const confirmReset =
      window.confirm(
        "Are you sure you want to reset all progress?"
      );

    if (!confirmReset) return;

    const defaultData = {
      level: 1,
      exp: 0,
      totalStudyTime: 0,
      quizBestScore: 0,
      gameBestScore: 0,
    };

    setUserData(defaultData);

    localStorage.setItem(
      "userData",
      JSON.stringify(defaultData)
    );

    alert("Progress has been reset.");
  }

  return (
    <div className="max-w-4xl space-y-8">

      <h1
        className="
        text-4xl
        font-black
        "
      >
        Settings
      </h1>

      {/* Theme */}

      <div
        className="
        p-8
        rounded-3xl
        bg-zinc-900
        "
      >
        <h2
          className="
          text-2xl
          mb-6
          "
        >
          Theme
        </h2>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          className="
          bg-orange-500
          px-6
          py-3
          rounded-xl
          "
        >
          {darkMode
            ? "🌙 Dark Mode"
            : "☀ Light Mode"}
        </button>
      </div>

      {/* Export Data */}

      <div
        className="
        bg-zinc-900
        rounded-3xl
        p-8
        "
      >
        <h2
          className="
          text-2xl
          mb-6
          "
        >
          Data Management
        </h2>

        <button
          onClick={() =>
            exportUserData(userData)
          }
          className="
          bg-green-600
          px-6
          py-3
          rounded-xl
          hover:bg-green-700
          transition
          "
        >
          📥 Export My Data
        </button>
      </div>

      {/* User Info */}

      <div
        className="
        bg-zinc-900
        rounded-3xl
        p-8
        "
      >
        <h2
          className="
          text-2xl
          mb-6
          "
        >
          User Statistics
        </h2>

        <div
          className="
          grid
          md:grid-cols-2
          gap-4
          "
        >
          <div>
            <p className="text-zinc-400">
              Level
            </p>

            <p className="text-2xl font-bold">
              {userData.level}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">
              EXP
            </p>

            <p className="text-2xl font-bold">
              {userData.exp}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">
              Quiz Best Score
            </p>

            <p className="text-2xl font-bold">
              {userData.quizBestScore}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">
              Game Best Score
            </p>

            <p className="text-2xl font-bold">
              {userData.gameBestScore}
            </p>
          </div>
        </div>
      </div>

      {/* Reset */}

      <div
        className="
        bg-zinc-900
        rounded-3xl
        p-8
        "
      >
        <h2
          className="
          text-2xl
          mb-4
          "
        >
          Danger Zone
        </h2>

        <p
          className="
          text-zinc-400
          mb-6
          "
        >
          Reset all learning progress,
          scores, and experience.
        </p>

        <button
          onClick={resetProgress}
          className="
          bg-red-500
          px-6
          py-3
          rounded-xl
          font-bold
          "
        >
          Reset Progress
        </button>
      </div>

    </div>
  );
}