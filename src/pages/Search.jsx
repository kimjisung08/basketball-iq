import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { searchData } from "../data/searchData";

export default function Search() {
  const location = useLocation();

  const navigate =
    useNavigate();

  const query =
    new URLSearchParams(
      location.search
    ).get("q") || "";

  const results =
    searchData.filter((item) =>
      item.title
        .toLowerCase()
        .includes(
          query.toLowerCase()
        )
    );

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-black">
        Search Results
      </h1>

      <p className="text-zinc-400">
        Searching for:
        {" "}
        <span className="text-orange-500">
          {query}
        </span>
      </p>

      {results.length === 0 ? (
        <div
          className="
          bg-zinc-900
          p-6
          rounded-2xl
          "
        >
          No results found.
        </div>
      ) : (
        results.map((item, index) => (
          <div
            key={index}
            onClick={() =>
              navigate(item.path)
            }
            className="
            bg-zinc-900
            p-5
            rounded-2xl
            cursor-pointer
            hover:bg-zinc-800
            hover:scale-[1.02]
            transition-all
            duration-300
            "
          >
            <h2 className="text-xl font-bold">
              {item.title}
            </h2>

            <p className="text-orange-500">
              {item.category}
            </p>

            <p className="text-zinc-400">
              Click to open →
            </p>
          </div>
        ))
      )}
    </div>
  );
}