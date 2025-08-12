import { useContext } from "react";
import { HomeContext } from "../contexts/HomeContext";
import { GameCarouselContext } from "../contexts/GameCarouselContext";
import Carousel from "../components/Carousel";
import CreatorsGrid from "../components/Creators";
import { helix } from 'ldrs'
import { Link } from "react-router";
helix.register()


export default function HomePage({ onAddCartItems }) {
  const { games, genres, creators } = useContext(HomeContext);
  const { loading } = useContext(GameCarouselContext); 

  return (
    <>
      {loading && (
        <div className="loading-overlay">
            <div className="d-flex ">
                <l-helix
                className='me-3'
                size="150"
                speed="2.5" 
                color="white" 
                ></l-helix>
                <h3 className="text-white my-auto">Prepara i controller...</h3>

            </div>
        </div>
      )}

      <div className="container text-white py-4">
        <Carousel />

        <section className="explore py-5 mb-5">
          <h2 className="mb-3">ESPLORA UN MONDO DI GIOCHI</h2>
          <div className="row gy-4">
            {games.map(game => (
                <div className="col-12 col-md-4 col-lg-3" key={game.id}>
                    <Link to={`/detail/${game.id}`}>
                        <div className="card card-glow text-bg-dark position-relative rounded bg-transparent p-1">
                        <img src={game.background_image} className="card-img" alt={game.name} />
                        <div className="card-img-overlay d-flex flex-column p-3">
                            <h5 className="card-title mt-auto">{game.name}</h5>
                            <p className="card-text">{game.released}</p>
                            <p className="card-text"><strong>rating:</strong> {game.rating}</p>
                            <button
                            className="btn btn-outline-primary d-flex ms-auto"
                            onClick={() => onAddCartItems(game)}
                            >
                            <p className="me-1 ms-auto fs-7 game-price">{`${game.price} €`}</p>
                            <i className="bi bi-cart4 fs-5"></i>
                            </button>
                        </div>
                        </div>
                    </Link>
                </div>
                
            ))}
          </div>
        </section>

        <section className="genres mb-5 py-5">
          <h2 className="mt-5 mb-3">TANTISSIMI GENERI</h2>
          <div className="row gy-4">
            {genres.map(genre => (
              <div className="col-12 col-md-4 col-lg-3" key={genre.id}>
                <div className="card card-glow text-bg-dark position-relative rounded bg-transparent p-1">
                  <img src={genre.image_background} className="card-img-small" alt={genre.name} />
                  <h4 className="card-title genre-title text-center py-2">{genre.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="creators py-5 mb-5">
          <h2 className="py-3">SCOPRI CHI SI TROVA DIETRO LA MAGIA</h2>
          <CreatorsGrid creators={creators} />
        </section>
      </div>
    </>
  );
}
