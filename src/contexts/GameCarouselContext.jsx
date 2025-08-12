import { createContext, useState, useEffect, useRef } from "react";
const apiKey = import.meta.env.VITE_APIKEY;

export const GameCarouselContext = createContext();

export function GameCarouselProvider({ children }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    async function fetchGames() {
      try {
        setLoading(true);
        const res = await fetch(`https://api.rawg.io/api/games?key=${apiKey}&ordering=released`);
        const data = await res.json();
        const gamesList = data.results || [];

        const gamesWithScreenshots = await Promise.all(
          gamesList.map(async (game) => {
            const resScreens = await fetch(`https://api.rawg.io/api/games/${game.id}/screenshots?key=${apiKey}`);
            const dataScreens = await resScreens.json();
            return {
              ...game,
              screenshots: dataScreens.results || []
            };
          })
        );

        setGames(gamesWithScreenshots);
      } catch (error) {
        console.error("Errore nel fetch dei giochi del carousel:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchGames();
  }, []);

  return (
    <GameCarouselContext.Provider value={{ games, loading }}>
      {children}
    </GameCarouselContext.Provider>
  );
}
