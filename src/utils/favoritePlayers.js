export function getFavorites() {
  return JSON.parse(
    localStorage.getItem(
      "favoritePlayers"
    ) || "[]"
  );
}

export function addFavorite(player) {
  const favorites =
    getFavorites();

  const exists =
    favorites.find(
      (p) => p.id === player.id
    );

  if (exists) return;

  favorites.push(player);

  localStorage.setItem(
    "favoritePlayers",
    JSON.stringify(favorites)
  );
}

export function removeFavorite(id) {
  const favorites =
    getFavorites().filter(
      (player) =>
        player.id !== id
    );

  localStorage.setItem(
    "favoritePlayers",
    JSON.stringify(favorites)
  );
}

export function isFavorite(id) {
  return getFavorites().some(
    (player) =>
      player.id === id
  );
}