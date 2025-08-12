import { createContext, useState, useEffect, useRef } from "react";

export const HomeContext = createContext();
const apiKey = import.meta.env.VITE_APIKEY;

export function HomeProvider({ children }) {
  const [games, setGames] = useState([]);
  const [genres, setGenres] = useState([]);
  const [creators, setCreators] = useState([]);
  const hasFetched = useRef(false);

  function randomPage() {
    return Math.ceil(Math.random() * 20);
  }

  function randomPrice() {
    return Number(((Math.random() * 70) + 13).toFixed(2));
  }

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    // Fetch games
    fetch(`https://api.rawg.io/api/games?key=${apiKey}&page=${randomPage()}`)
      .then(res => res.json())
      .then(data => {
        const gamesWithPrice = data.results.map(game => ({
          ...game,
          price: randomPrice(),
        }));
        setGames(gamesWithPrice);
      })
      .catch(err => console.error(err));

    // Fetch genres
    fetch(`https://api.rawg.io/api/genres?key=${apiKey}`)
      .then(res => res.json())
      .then(data => setGenres(data.results))
      .catch(err => console.error(err));

    // Fetch creators
    fetch(`https://api.rawg.io/api/creators?key=${apiKey}&page=${randomPage()}`)
      .then(res => res.json())
      .then(data => setCreators(data.results))
      .catch(err => console.error(err));
  }, []);

  return (
    <HomeContext.Provider value={{ games, genres, creators }}>
      {children}
    </HomeContext.Provider>
  );
}
