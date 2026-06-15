import { useState } from "react";

import { playersData }
from "../data/playersData";

import PlayerCard
from "../components/PlayerCard";

export default function Players() {

const [search, setSearch] =
useState("");

const [position, setPosition] =
useState("ALL");

const [selectedPlayer,
setSelectedPlayer] =
useState(playersData[0]);

const filteredPlayers =
playersData.filter((player) => {

  const matchName =
    player.name
      .toLowerCase()
      .includes(
        search.toLowerCase()
      );

  const matchPosition =
    position === "ALL"
      ? true
      : player.position ===
        position;

  return (
    matchName &&
    matchPosition
  );
});

return ( <div className="space-y-8">

  <h1
    className="
    text-4xl
    font-black
    "
  >
    NBA Players
  </h1>

  <input
    type="text"
    placeholder="Search Player..."
    value={search}
    onChange={(e) =>
      setSearch(
        e.target.value
      )
    }
    className="
    w-full
    p-4
    rounded-xl
    bg-zinc-900
    "
  />

  <div className="flex gap-3 flex-wrap">

    {[
      "ALL",
      "PG",
      "SG",
      "SF",
      "PF",
      "C",
    ].map((pos) => (

      <button
        key={pos}
        onClick={() =>
          setPosition(pos)
        }
        className={`
          px-4
          py-2
          rounded-xl

          ${
            position === pos
              ? "bg-orange-500"
              : "bg-zinc-800"
          }
        `}
      >
        {pos}
      </button>

    ))}

  </div>

  <div
    className="
    grid
    lg:grid-cols-3
    gap-8
    "
  >

    <div
      className="
      lg:col-span-2
      grid
      md:grid-cols-2
      gap-5
      "
    >

      {filteredPlayers.map(
        (player) => (

          <div
            key={player.id}
            onClick={() =>
              setSelectedPlayer(
                player
              )
            }
            className="
            cursor-pointer
            hover:scale-[1.02]
            transition-all
            "
          >
            <PlayerCard
              player={player}
            />
          </div>

        )
      )}

    </div>

    <div
      className="
      bg-zinc-900
      rounded-3xl
      p-6
      sticky
      top-24
      h-fit
      "
    >

      <h2
        className="
        text-3xl
        font-black
        "
      >
        {selectedPlayer.name}
      </h2>

      <p
        className="
        text-orange-500
        mb-6
        "
      >
        #{selectedPlayer.number}
      </p>

      <div className="space-y-4">

        <div>
          <p className="text-zinc-500">
            Team
          </p>

          <p className="font-bold">
            {selectedPlayer.team}
          </p>
        </div>

        <div>
          <p className="text-zinc-500">
            Position
          </p>

          <p className="font-bold">
            {selectedPlayer.position}
          </p>
        </div>

        <div>
          <p className="text-zinc-500">
            Height
          </p>

          <p className="font-bold">
            {selectedPlayer.height}
          </p>
        </div>

        <div>
          <p className="text-zinc-500">
            Weight
          </p>

          <p className="font-bold">
            {selectedPlayer.weight}
          </p>
        </div>

      </div>

      <div className="mt-8">

        <h3
          className="
          text-xl
          font-bold
          mb-4
          "
        >
          Season Stats
        </h3>

        <div
          className="
          grid
          grid-cols-3
          gap-3
          "
        >

          <div
            className="
            bg-zinc-800
            p-3
            rounded-xl
            "
          >
            <p className="text-zinc-500">
              PPG
            </p>

            <p className="font-bold text-xl">
              {selectedPlayer.ppg}
            </p>
          </div>

          <div
            className="
            bg-zinc-800
            p-3
            rounded-xl
            "
          >
            <p className="text-zinc-500">
              APG
            </p>

            <p className="font-bold text-xl">
              {selectedPlayer.apg}
            </p>
          </div>

          <div
            className="
            bg-zinc-800
            p-3
            rounded-xl
            "
          >
            <p className="text-zinc-500">
              RPG
            </p>

            <p className="font-bold text-xl">
              {selectedPlayer.rpg}
            </p>
          </div>

        </div>

      </div>

      <div className="mt-8">

        <h3
          className="
          text-xl
          font-bold
          mb-4
          "
        >
          Player Ratings
        </h3>

        <div className="mb-4">

          <div className="flex justify-between">
            <span>Offense</span>
            <span>
              {selectedPlayer.offense}
            </span>
          </div>

          <div className="w-full bg-zinc-800 rounded-full h-3 mt-2">

            <div
              className="
              bg-orange-500
              h-3
              rounded-full
              "
              style={{
                width:
                  `${selectedPlayer.offense}%`,
              }}
            />

          </div>

        </div>

        <div className="mb-4">

          <div className="flex justify-between">
            <span>Defense</span>
            <span>
              {selectedPlayer.defense}
            </span>
          </div>

          <div className="w-full bg-zinc-800 rounded-full h-3 mt-2">

            <div
              className="
              bg-blue-500
              h-3
              rounded-full
              "
              style={{
                width:
                  `${selectedPlayer.defense}%`,
              }}
            />

          </div>

        </div>

        <div>

          <div className="flex justify-between">
            <span>Passing</span>
            <span>
              {selectedPlayer.passing}
            </span>
          </div>

          <div className="w-full bg-zinc-800 rounded-full h-3 mt-2">

            <div
              className="
              bg-green-500
              h-3
              rounded-full
              "
              style={{
                width:
                  `${selectedPlayer.passing}%`,
              }}
            />

          </div>

        </div>

      </div>

      <div className="mt-8">

        <h3
          className="
          text-xl
          font-bold
          mb-3
          "
        >
          Description
        </h3>

        <p className="text-zinc-400">
          {selectedPlayer.description}
        </p>

      </div>

    </div>

  </div>

</div>

);
}