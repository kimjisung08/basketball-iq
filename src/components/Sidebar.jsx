import { NavLink } from "react-router-dom";

const menus = [
["🏠", "Dashboard", "/"],
["📖", "Rules", "/rules"],
["🏀", "Positions", "/positions"],
["⭐", "Players", "/players"],
["📋", "Tactics Board", "/tactics"],
["🧠", "Quiz", "/quiz"],
["🎯", "Scenario Quiz", "/scenario"],
["🎮", "Mini Game", "/game"],
["📚", "Dictionary", "/dictionary"],
["📊", "Analysis", "/analysis"],
["🤖", "AI Coach", "/coach"],
["👤", "My Profile", "/mypage"],
["⚙️", "Settings", "/settings"],
];

export default function Sidebar() {
return ( <aside
   className="
   w-72
   min-h-screen
   bg-gradient-to-b
   from-zinc-950
   via-zinc-900
   to-black
   border-r
   border-zinc-800
   text-white
   p-5
   "
 > <div className="mb-10"> <h1
       className="
       text-3xl
       font-black
       text-orange-500
       "
     >
Basketball IQ </h1>
    <p
      className="
      text-zinc-500
      text-sm
      mt-2
      "
    >
      Train Like An NBA Player
    </p>
  </div>

  <nav className="space-y-2">
    {menus.map(
      ([icon, label, path]) => (
        <NavLink
          key={path}
          to={path}
          className={({ isActive }) =>
            `
            flex
            items-center
            gap-3
            px-4
            py-3
            rounded-2xl
            transition-all
            duration-300

            ${
              isActive
                ? `
                bg-orange-500
                text-white
                shadow-lg
                shadow-orange-500/30
                scale-[1.02]
                `
                : `
                text-zinc-300
                hover:bg-zinc-800
                hover:text-white
                `
            }
          `
          }
        >
          <span className="text-xl">
            {icon}
          </span>

          <span>
            {label}
          </span>
        </NavLink>
      )
    )}
  </nav>

  <div
    className="
    mt-10
    p-4
    rounded-2xl
    bg-zinc-900
    border
    border-zinc-800
    "
  >
    <h3 className="font-bold mb-2">
      🏆 Pro Tip
    </h3>

    <p
      className="
      text-sm
      text-zinc-400
      "
    >
      Complete quizzes daily to
      level up faster.
    </p>
  </div>
</aside>

);
}