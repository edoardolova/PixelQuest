import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
const apiKey = import.meta.env.VITE_APIKEY;

// Funzione per generare prezzo casuale
function generateRandomPrice() {
  const price = (Math.random() * (69.99 - 9.99) + 9.99).toFixed(2);
  return parseFloat(price);
}

export default function DetailPage({onAddCartItems}) {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [screenshots, setScreenshots] = useState([]);
  const [mainImage, setMainImage] = useState("");
  const [price, setPrice] = useState(null);

  useEffect(() => {
    fetch(`https://api.rawg.io/api/games/${id}?key=${apiKey}`)
      .then(res => res.json())
      .then(data => {
        const gameWithPrice = { ...data, price: generateRandomPrice() };
        setGame(gameWithPrice);
        setMainImage(data.background_image);
      });

    fetch(`https://api.rawg.io/api/games/${id}/screenshots?key=${apiKey}`)
      .then(res => res.json())
      .then(data => {
        setScreenshots(data.results || []);
      });
  }, [id]);

  if (!game) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100 text-white">
        <div className="spinner-border me-3" role="status"></div>
        <span>Preparando il tuo prossimo viaggio...</span>
      </div>
    );
  }

  return (
    <div className="container py-5 text-white">
      <h1 className="mb-4">{game.name}</h1>

      <div className="row g-4">
        <div className="col-lg-7">
          <img
            src={mainImage}
            alt={game.name}
            className="img-fluid rounded shadow mb-3"
          />

          {screenshots.length > 0 && (
            <div className="d-flex flex-wrap gap-2">
              {screenshots.slice(0, 6).map((shot) => (
                <img
                  key={shot.id}
                  src={shot.image}
                  alt="Screenshot"
                  className="rounded"
                  style={{
                    width: "calc(33% - 5px)",
                    height: "150px",
                    cursor: "pointer",
                    objectFit: "cover"
                  }}
                  onClick={() => setMainImage(shot.image)} 
                />
              ))}
            </div>
          )}
        </div>

        <div className="col-lg-5">
          <h4 className="text-primary">Informazioni sul gioco</h4>
          <p className="small ">{game.released}</p>
          <p className="small" style={{color:"gray"}}>{game.description_raw}</p>

          <div className="mt-4">
            <p>
              <strong>Generi: </strong>
              {game.genres.map((g) => g.name).join(", ")}
            </p>
            <p>
              <strong>Piattaforme: </strong>
              {game.platforms.map((p) => p.platform.name).join(", ")}
            </p>
            <p>
              <strong>Rating: </strong>
              {game.rating} / 5 ({game.ratings_count} voti)
            </p>
          </div>

          <div className="mt-4 p-3 bg-dark rounded shadow-sm">
            <h5 className="mb-3">Acquista ora</h5>
            <div className="d-flex align-items-center">
              <span className="fs-4 me-3 text-success fw-bold">
                {`${game.price} €`}
              </span>
              <button className="btn btn-outline-primary" onClick={()=>onAddCartItems(game)}>
                <i className="bi bi-cart4 me-2"></i> Aggiungi al carrello
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
