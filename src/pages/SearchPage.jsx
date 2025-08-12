import { useContext, useEffect, useState } from "react";
import { SearchContext } from "../contexts/SearchContext";
import { Link } from "react-router";

const apiKey = import.meta.env.VITE_APIKEY;

export default function SearchPage({ onAddCartItems }) {
  const {
    search,
    searchedGames,
    selectedGenres,
    toggleGenre,
  } = useContext(SearchContext);

  const [genres, setGenres] = useState([]);

  useEffect(() => {
    fetch(`https://api.rawg.io/api/genres?key=${apiKey}`)
      .then((res) => res.json())
      .then((data) => setGenres(data.results))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container py-5">
        <h2 className="text-white">
            {search.trim() ? `Risultati per "${search}"` : "Giochi per genere"}
        </h2>

        <div className="row gy-2 mb-4">
        {genres.map((genre) => (
            <div className="col-3" key={genre.id}>
            <label className="list-group-item d-flex align-items-center text-white">
                <input
                type="radio"
                name="genre" 
                className="form-check-input me-2"
                checked={selectedGenres.includes(genre.id)}
                onChange={() => toggleGenre(genre.id, true)} 
                />
                {genre.name}
            </label>
            </div>
        ))}
        </div>


      {searchedGames.length > 0 ? (
        <div className="row">
          {searchedGames.map((game) => (
            <div className="col-12" key={game.id}>
              <Link to={`/detail/${game.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="d-flex border-bottom text-white py-3">
                  <img
                    className="rounded me-4"
                    src={game.background_image}
                    alt={game.name}
                    style={{ height: "60px", width: "120px" }}
                  />
                  <h5 className="my-auto">{game.name}</h5>
                  <p className="my-auto ms-auto me-5">{game.released}</p>
                  <button
                    className="btn btn-outline-primary d-flex"
                    onClick={(e) => {
                        e.preventDefault(); 
                        e.stopPropagation(); 
                      onAddCartItems(game)
                    }}
                  >
                    <p className="my-auto me-2">{`${game.price} €`}</p>
                    <i className="bi bi-cart4 fs-5 my-auto"></i>
                  </button>
                </div>
              
              </Link>
              </div>
          ))}
        </div>
      ) : (
        <p className="text-white">Nessun risultato trovato.</p>
      )}
    </div>
  );
}
