import XPCard from "../components/XPCard";
import AchievementCard from "../components/AchievementCard";
import ProgressCard from "../components/ProgressCard";
import { getFavorites } from "../utils/favoritePlayers";
import { achievements } from "../data/achievements";
import { useUser } from "../context/UserContext";
import { getHistory } from "../utils/historyManager";
import { getProgress } from "../utils/progressManager";
import { rulesData } from "../data/rulesData";
import { positionsData } from "../data/positionsData";
import { tacticsData } from "../data/tacticsData";

export default function MyPage() {
  const { userData } = useUser();

  const history = getHistory();

  const favorites =
  getFavorites();

  const progress =
  getProgress();

  const rulesProgress =
    Math.min(
      100,
      Math.floor(
        (
          (progress.rules?.length || 0)
          /
          rulesData.length
        ) * 100
      )
    );

  const positionsProgress =
    Math.min(
      100,
      Math.floor(
        (
          (progress.positions?.length || 0)
          /
          positionsData.length
        ) * 100
      )
    );

  const tacticsProgress =
    Math.min(
      100,
      Math.floor(
        (
          (progress.tactics?.length || 0)
          /
          tacticsData.length
        ) * 100
      )
    );

  function isUnlocked(achievement) {
    if (achievement.requiredLevel) {
      return (
        userData.level >=
        achievement.requiredLevel
      );
    }

    if (achievement.requiredScore) {
      return (
        userData.quizBestScore >=
        achievement.requiredScore
      );
    }

    if (achievement.requiredGameScore) {
      return (
        userData.gameBestScore >=
        achievement.requiredGameScore
      );
    }

    return false;
  }

  return (
    <div className="space-y-8">

      <h1 className="text-4xl font-black">
        My Profile
      </h1>

      <XPCard
        level={userData.level}
        exp={userData.exp}
      />

      {/* Stats */}

      <div
        className="
        grid
        md:grid-cols-3
        gap-5
        "
      >
        <div className="bg-zinc-900 p-5 rounded-2xl">
          <h2 className="font-bold">
            Quiz Best
          </h2>

          <p className="text-3xl mt-3">
            {userData.quizBestScore}
          </p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
          <h2 className="font-bold">
            Game Best
          </h2>

          <p className="text-3xl mt-3">
            {userData.gameBestScore}
          </p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl">
          <h2 className="font-bold">
            Study Time
          </h2>

          <p className="text-3xl mt-3">
            {userData.totalStudyTime}
            h
          </p>
        </div>
      </div>

      {/* Learning Progress */}

      <div className="space-y-4">

        <h2
          className="
          text-2xl
          font-bold
          "
        >
          Learning Progress
        </h2>

        <ProgressCard
          title="Rules"
          progress={rulesProgress}
        />

        <ProgressCard
          title="Positions"
          progress={positionsProgress}
        />

        <ProgressCard
          title="Tactics"
          progress={tacticsProgress}
        />

      </div>

      {/* Achievements */}

      <div>
        <h2
          className="
          text-2xl
          font-bold
          mb-4
          "
        >
          Achievements
        </h2>

        <div
          className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-4
          "
        >
          {achievements.map(
            (achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={
                  achievement
                }
                unlocked={isUnlocked(
                  achievement
                )}
              />
            )
          )}
        </div>
      </div>
      
      {/* Favorite Players */}

      <div>

        <h2
          className="
          text-2xl
          font-bold
          mb-4
          "
        >
          Favorite Players
        </h2>

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >

          {favorites.length === 0 ? (
            <p className="text-zinc-400">
              No favorite players.
            </p>
          ) : (
            favorites.map(
              (player) => (
                <div
                  key={player.id}
                  className="
                  py-3
                  border-b
                  border-zinc-800
                  "
                >
                  ⭐ {player.name}
                  {" - "}
                  {player.team}
                </div>
              )
            )
          )}

        </div>

      </div>

      {/* Recent Activity */}

      <div>
        <h2
          className="
          text-2xl
          font-bold
          mb-4
          "
        >
          Recent Activity
        </h2>

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          {history.length === 0 ? (
            <p className="text-zinc-400">
              No activity yet.
            </p>
          ) : (
            history.map(
              (item, index) => (
                <div
                  key={index}
                  className="
                  flex
                  justify-between
                  py-3
                  border-b
                  border-zinc-800
                  "
                >
                  <span>
                    {item.title}
                  </span>

                  <span
                    className="
                    text-zinc-400
                    "
                  >
                    {item.date}
                  </span>
                </div>
              )
            )
          )}
        </div>
      </div>

    </div>
  );
}