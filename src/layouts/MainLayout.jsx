import Sidebar from "../components/Sidebar";
import { useTheme } from "../context/ThemeContext";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function MainLayout({
children,
}) {
const { darkMode } =
useTheme();

const { userData } =
useUser();

const navigate = useNavigate();
  useNavigate();

const [searchText,
setSearchText] =
  useState("");

return (
<div
className={`       flex
      min-h-screen
      ${
        darkMode
          ? "bg-black text-white"
          : "bg-gray-100 text-black"
      }
      `}
> <Sidebar />

  <div
    className="
    flex-1
    flex
    flex-col
    "
  >
    {/* Header */}

    <header
      className="
      sticky
      top-0
      z-50
      h-20
      border-b
      border-zinc-800
      bg-zinc-950/90
      backdrop-blur
      px-8
      flex
      items-center
      justify-between
      "
    >
      <div>
        <h2
          className="
          text-2xl
          font-black
          "
        >
          Basketball IQ Pro
        </h2>

        <p
          className="
          text-sm
          text-zinc-400
          "
        >
          Learn Basketball Like A Professional
        </p>
      </div>

      <div
        className="
        flex
        items-center
        gap-4
        "
      >
        <input
          type="text"
          placeholder="Search..."
          value={searchText}
          onChange={(e) =>
            setSearchText(
              e.target.value
            )
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate(
                `/search?q=${searchText}`
              );
            }
          }}
          className="
          w-64
          px-4
          py-2
          rounded-xl
          bg-zinc-900
          border
          border-zinc-700
          outline-none
          "
        />

        <button
          className="
          bg-zinc-900
          w-12
          h-12
          rounded-xl
          text-xl
          "
        >
          🔔
        </button>

        <div
          className="
          bg-orange-500
          px-4
          py-2
          rounded-xl
          font-bold
          "
        >
          LV {userData.level}
        </div>
      </div>
    </header>

    {/* Content */}

    <main
      className="
      flex-1
      p-8
      overflow-auto
      "
    >
      {children}
    </main>
  </div>
</div>

);
}