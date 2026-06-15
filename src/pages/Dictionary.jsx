import { useState } from "react";
import { dictionaryData } from "../data/dictionaryData";

export default function Dictionary() {
  const [search, setSearch] =
    useState("");

  const filteredTerms =
    dictionaryData.filter((item) =>
      item.term
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="space-y-8">

      <div>
        <h1
          className="
          text-4xl
          font-black
          "
        >
          Basketball Dictionary
        </h1>

        <p
          className="
          text-zinc-400
          mt-2
          "
        >
          Learn basketball terms and concepts.
        </p>
      </div>

      <input
        type="text"
        placeholder="Search a basketball term..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="
        w-full
        p-4
        rounded-2xl
        bg-zinc-900
        border
        border-zinc-700
        outline-none
        "
      />

      <div
        className="
        grid
        md:grid-cols-2
        gap-4
        "
      >
        {filteredTerms.map(
          (item) => (
            <div
              key={item.id}
              className="
              bg-zinc-900
              p-6
              rounded-2xl
              "
            >
              <h2
                className="
                text-2xl
                font-bold
                text-orange-500
                "
              >
                {item.term}
              </h2>

              <p className="mt-3">
                {item.description}
              </p>
            </div>
          )
        )}
      </div>

      {filteredTerms.length === 0 && (
        <div
          className="
          text-center
          text-zinc-400
          "
        >
          No terms found.
        </div>
      )}

    </div>
  );
}