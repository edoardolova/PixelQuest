import { createContext, useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export const SearchContext = createContext();

export function SearchProvider({ children }) {
  const [search, setSearch] = useState("");
  const [searchedGames, setSearchedGames] = useState([]);
  const [selectedGenres, setSelectedGenres] = useState([]);

  const navigate = useNavigate();
  const hasNavigatedToSearch = useRef(false);

  const apiKey = import.meta.env.VITE_APIKEY;

  const randomPrice = () => {
    return (Math.random() * (60 - 10) + 10).toFixed(2);
  };

const toggleGenre = (genreId, isRadio = false) => {
  if (isRadio) {
    setSelectedGenres([genreId]); 
  } 
  else {
    setSelectedGenres((prev) =>
      prev.includes(genreId) ? prev.filter((id) => id !== genreId) : [...prev, genreId]
    );
  }
};


useEffect(() => {
  // Se non c'è testo e nessun genere selezionato  non cercare
  if (search.trim() === "" && selectedGenres.length === 0) return;

  if (!hasNavigatedToSearch.current) {
    navigate("/search");
    hasNavigatedToSearch.current = true;
  }

  const genreParam = selectedGenres.join(",");
  const url = `https://api.rawg.io/api/games?key=${apiKey}&page_size=30`
    + (search.trim() ? `&search=${search}` : "")
    + (genreParam ? `&genres=${genreParam}` : "")


  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const gamesWithPrice = data.results.map((game) => ({
        ...game,
        price: randomPrice(),
      }));
      setSearchedGames(gamesWithPrice);
    })
    .catch((err) => console.error(err));
}, [search, selectedGenres, navigate, apiKey]);


  useEffect(() => {
    if (search.trim() === "") {
      hasNavigatedToSearch.current = false;
      setSearchedGames([]);
    }
  }, [search]);

  return (
    <SearchContext.Provider
      value={{
        search,
        setSearch,
        searchedGames,
        selectedGenres,
        toggleGenre,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}
