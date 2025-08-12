export default function Footer() {
  return (
    <footer className="bg-dark text-secondary py-4 mt-auto border-top " style={{ borderColor: "rgba(255,255,255,0.1)" }}>
      <div className="container text-center">

        <h5 className="mb-4 text-uppercase text-white">
          Iscriviti alla nostra newsletter
        </h5>

        <ul className="list-unstyled d-flex justify-content-center flex-wrap mb-4 gap-3">
          <li>
            <a href="#" className="text-secondary text-decoration-none hover-white">
              <i className="bi bi-facebook fs-4"></i>
            </a>
          </li>
          <li>
            <a href="#" className="text-secondary text-decoration-none hover-white">
              <i className="bi bi-instagram fs-4"></i>
            </a>
          </li>
          <li>
            <a href="#" className="text-secondary text-decoration-none hover-white">
              <i className="bi bi-tiktok fs-4"></i>
            </a>
          </li>
          <li>
            <a href="#" className="text-secondary text-decoration-none hover-white">
              <i className="bi bi-twitter-x fs-4"></i>
            </a>
          </li>
        </ul>

        <ul className="list-unstyled d-flex justify-content-center flex-wrap mb-4 gap-3 small">
          <li><a href="#" className="text-secondary text-decoration-none hover-white">Cookie settings</a></li>
          <li><a href="#" className="text-secondary text-decoration-none hover-white">Privacy e Cookie</a></li>
          <li><a href="#" className="text-secondary text-decoration-none hover-white">Termini e condizioni</a></li>
        </ul>

        <p className="text-white-50 small mb-0">
          PixelQuest® S.R.L. - Sede legale: Via del Gaming 42, 20100 Milano, Italia  
          C.F. e P.IVA: 98765432109 - Registro Imprese MI - REA: MI-9876543
        </p>

      </div>

      <style>{`
        .hover-white:hover {
          color: white !important;
        }
      `}</style>
    </footer>
  );
}
