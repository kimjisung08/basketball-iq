import HeroBanner from "../components/HeroBanner";
import XPCard from "../components/XPCard";
import AchievementCard from "../components/AchievementCard";
import RecentActivity from "../components/RecentActivity";

import { quotes } from "../data/quotes";
import { achievements } from "../data/achievements";

import { useUser } from "../context/UserContext";

export default function Home() {
  const { userData } = useUser();

  const randomQuote =
    quotes[
      Math.floor(
        Math.random() * quotes.length
      )
    ];

  return (
    <div className="space-y-8">

      <HeroBanner />

      <XPCard
        level={userData.level}
        exp={userData.exp}
      />

      {/* Stats */}
      <div
        className="
        grid
        md:grid-cols-4
        gap-4
        "
      >

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          <h3 className="text-zinc-400">
            Level
          </h3>

          <p
            className="
            text-3xl
            font-bold
            text-orange-500
            "
          >
            {userData.level}
          </p>
        </div>

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          <h3 className="text-zinc-400">
            XP
          </h3>

          <p
            className="
            text-3xl
            font-bold
            "
          >
            {userData.exp}
          </p>
        </div>

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          <h3 className="text-zinc-400">
            Quiz Best
          </h3>

          <p
            className="
            text-3xl
            font-bold
            "
          >
            {userData.quizBestScore}
          </p>
        </div>

        <div
          className="
          bg-zinc-900
          rounded-2xl
          p-5
          "
        >
          <h3 className="text-zinc-400">
            Game Best
          </h3>

          <p
            className="
            text-3xl
            font-bold
            "
          >
            {userData.gameBestScore}
          </p>
        </div>

      </div>

      {/* Challenge + Quote */}
      <div
        className="
        grid
        lg:grid-cols-2
        gap-6
        "
      >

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
            Today's Challenge
          </h2>

          <p className="text-zinc-300">
            Learn Pick & Roll Basics
          </p>
        </div>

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
            Quote of the Day
          </h2>

          <p>
            "{randomQuote.quote}"
          </p>

          <p
            className="
            text-orange-500
            mt-4
            "
          >
            - {randomQuote.author}
          </p>
        </div>

      </div>

      {/* Activity + Achievement */}
      <div
        className="
        grid
        lg:grid-cols-2
        gap-6
        "
      >

        <RecentActivity />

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
            Achievements
          </h2>

          <div className="space-y-4">

            {achievements
              .slice(0, 2)
              .map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                />
              ))}

          </div>

        </div>

      </div>

      {/* Quick Access */}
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
          Quick Access
        </h2>

        <div
          className="
          grid
          md:grid-cols-3
          gap-4
          "
        >

          <a
            href="/quiz"
            className="
            bg-orange-500
            text-center
            py-4
            rounded-xl
            font-bold
            hover:opacity-90
            transition
            "
          >
            Quiz
          </a>

          <a
            href="/game"
            className="
            bg-orange-500
            text-center
            py-4
            rounded-xl
            font-bold
            hover:opacity-90
            transition
            "
          >
            Game
          </a>

          <a
            href="/analysis"
            className="
            bg-orange-500
            text-center
            py-4
            rounded-xl
            font-bold
            hover:opacity-90
            transition
            "
          >
            Analysis
          </a>

        </div>

      </div>

    </div>
  );
}