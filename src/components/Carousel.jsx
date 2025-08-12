import { useState, useRef, useContext, useEffect } from "react";
import { GameCarouselContext } from "../contexts/GameCarouselContext";
import '../styles/carousel.css';

export default function GameCarousel() {
  const { games } = useContext(GameCarouselContext);
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);

  const goToSlide = (index) => setCurrent(index);

  const startAutoPlay = () => {
    if (intervalRef.current || games.length === 0) return;
    intervalRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % games.length);
    }, 4000);
  };

  const stopAutoPlay = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  useEffect(() => {
    if (games.length > 0) startAutoPlay();
    return () => stopAutoPlay();
  }, [games]);

  if (!games.length) return <p>Loading...</p>;

  return (
    <>
      <h5 className="px-2 fw-bold">ULTIME USCITE</h5>

      <div className="carousel mb-5" onMouseEnter={stopAutoPlay} onMouseLeave={startAutoPlay}>
        <div className="carousel-track-container">
          <div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
            {games.map((game) => (
              <div className="carousel-slide" key={game.id}>
                <div className="slide-left">
                  <img src={game.background_image} alt={game.name} />
                </div>
                <div className="slide-right">
                  <h2>{game.name}</h2>
                  <div className="slide-thumbs">
                    {game.screenshots?.slice(0, 4).map((shot, i) => (
                      <img key={i} src={shot.image} alt={`thumb-${i}`} />
                    ))}
                  </div>
                  <p className="slide-status">Disponibile ora</p>
                  <span className="tag">Ultime uscite</span>
                  <p className="price">Free-to-Play</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="carousel-indicators">
          {games.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === current ? "active" : ""}`}
              onClick={() => goToSlide(index)}
            ></button>
          ))}
        </div>
      </div>
    </>
  );
}
