import { useRef } from "react";

export default function CreatorsGrid({ creators }) {
  const handleMouseMove = (e, cardRef) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // posizione x del mouse nella card
    const y = e.clientY - rect.top;  // posizione y del mouse nella card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // rotation
    const rotateX = ((y - centerY) / centerY) * 25; 
    const rotateY = ((x - centerX) / centerX) * -25;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
  };

  const handleMouseLeave = (cardRef) => {
    const card = cardRef.current;
    card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
  };

  return (
    <div className="row gy-4">
      {creators?.map((creator) => {
        const cardRef = useRef(null);
        return (
          <div key={creator.id} className="col-12 col-md-4 col-lg-3">
            <div ref={cardRef} className=" tilt-card h-100 text-center p-3" onMouseMove={(e) => handleMouseMove(e, cardRef)} onMouseLeave={() => handleMouseLeave(cardRef)} >
              <img className="creator-img mx-auto mb-3" src={creator.image} alt={creator.name} />
              <h4 className="mb-2">{creator.name}</h4>

              <div className="mb-3">
                <p className="fw-bold mb-1">Ruoli:</p>
                <div className="d-flex flex-wrap justify-content-center gap-1">
                  {creator.positions.map((pos) => (
                    <span key={pos.id} className="creator-role-badge" > {pos.name} </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="fw-bold mb-1">Giochi:</p>
                <ul className="list-unstyled mb-0">
                  {creator.games.slice(0, 3).map((game) => (
                    <li key={game.id}>{game.name}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
