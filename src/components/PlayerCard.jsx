export default function PlayerCard({
player,
}) {

function getTeamColor(team) {

switch (team) {

  case "Los Angeles Lakers":
    return "from-purple-900 via-purple-700 to-yellow-500";

  case "Golden State Warriors":
    return "from-blue-900 via-blue-700 to-yellow-400";

  case "Boston Celtics":
    return "from-green-900 via-green-700 to-green-400";

  case "Milwaukee Bucks":
    return "from-emerald-900 via-emerald-700 to-emerald-400";

  case "Denver Nuggets":
    return "from-blue-900 via-blue-700 to-yellow-500";

  default:
    return "from-zinc-900 to-zinc-700";
}

}

const overall = player.overall;

function getTier() {

if (overall >= 95)
  return "S";

if (overall >= 90)
  return "A";

if (overall >= 85)
  return "B";

return "C";

}

return (

<div
  className={`
  relative
  overflow-hidden
  rounded-3xl
  text-white
  bg-gradient-to-br
  ${getTeamColor(player.team)}
  hover:scale-105
  transition-all
  duration-300
  shadow-2xl
  border
  border-white/10
  `}
>

  {/* PLAYER IMAGE */}

  <img
    src={player.image}
    alt={player.name}
    className="
    w-full
    h-56
    object-cover
    "
  />

  {/* OVERALL */}

  <div
    className="
    absolute
    top-3
    right-4
    text-5xl
    font-black
    drop-shadow-lg
    "
  >
    {overall}
  </div>

  {/* TIER */}

  <div
    className="
    absolute
    top-3
    left-3
    bg-black/50
    backdrop-blur
    px-3
    py-1
    rounded-full
    font-black
    "
  >
    {getTier()}
  </div>

  {/* CONTENT */}

  <div className="p-5">

    <div
      className="
      text-white/80
      text-sm
      font-bold
      "
    >
      {player.position}
    </div>

    <h2
      className="
      text-2xl
      font-black
      mt-1
      "
    >
      {player.name}
    </h2>

    <p
      className="
      text-white/80
      mb-5
      "
    >
      {player.team}
    </p>

    {/* STATS */}

    <div className="space-y-3">

      <div>

        <div className="flex justify-between">
          <span>OFF</span>
          <span>{player.offense}</span>
        </div>

        <div
          className="
          h-2
          bg-white/20
          rounded-full
          mt-1
          "
        >
          <div
            className="
            h-2
            bg-orange-400
            rounded-full
            "
            style={{
              width:
                `${player.offense}%`,
            }}
          />
        </div>

      </div>

      <div>

        <div className="flex justify-between">
          <span>DEF</span>
          <span>{player.defense}</span>
        </div>

        <div
          className="
          h-2
          bg-white/20
          rounded-full
          mt-1
          "
        >
          <div
            className="
            h-2
            bg-cyan-400
            rounded-full
            "
            style={{
              width:
                `${player.defense}%`,
            }}
          />
        </div>

      </div>

      <div>

        <div className="flex justify-between">
          <span>PASS</span>
          <span>{player.passing}</span>
        </div>

        <div
          className="
          h-2
          bg-white/20
          rounded-full
          mt-1
          "
        >
          <div
            className="
            h-2
            bg-green-400
            rounded-full
            "
            style={{
              width:
                `${player.passing}%`,
            }}
          />
        </div>

      </div>

    </div>

  </div>

  {/* JERSEY NUMBER */}

  <div
    className="
    absolute
    bottom-2
    right-4
    text-7xl
    font-black
    text-white/10
    "
  >
    #{player.number}
  </div>

</div>

);
}