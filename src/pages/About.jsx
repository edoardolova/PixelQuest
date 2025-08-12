import React from "react";
import '../styles/about.css'
export default function About() {
  return (
    <div className="container-about">
      <h1 className="title">About PixelQuest</h1>
      <div className="grid">
        <div className="grid-item large">
          <h2>Chi siamo</h2>
          <p>
            PixelQuest è il tuo punto di riferimento per esplorare il mondo dei videogiochi. 
            Mostriamo una vasta raccolta di videogiochi, recensioni approfondite e dati dettagliati per aiutarti a scegliere il gioco perfetto.
          </p>
        </div>

        <div className="grid-item medium">
          <h3>La nostra missione</h3>
          <p>
            Offrire un'esperienza semplice e intuitiva per scoprire e analizzare i tuoi videogiochi preferiti.
          </p>
        </div>

        <div className="grid-item large">
          <h3>Cosa facciamo</h3>
          <p>
            Mostriamo dati come valutazioni, generi, piattaforme, e statistiche sui giochi, tutto raccolto in un'interfaccia moderna e organizzata.
          </p>
        </div>

        <div className="grid-item medium">
          <h2>Unisciti a noi!</h2>
          <p>
            Sia che tu sia un gamer occasionale o un appassionato hardcore, PixelQuest è qui per guidarti nella tua avventura videoludica.
          </p>
        </div>

        <div className="grid-item large">
          <h3>Perché PixelQuest?</h3>
          <p>
            Perché amiamo i videogiochi quanto te e vogliamo rendere la tua ricerca il più semplice possibile.
          </p>
        </div>

        <div className="grid-item narrowLong">
          <h3>Eventi in arrivo</h3>
          <p>
            Non perderti le ultime fiere, tornei e eventi speciali nel mondo dei videogiochi.
          </p>
        </div>

        <div className="grid-item narrowLong">
          <h3>Consigli del mese</h3>
          <p>
            Ogni mese selezioniamo giochi consigliati, trucchi e novità per tenerti aggiornato.
          </p>
        </div>
      </div>
    </div>
  );
}
