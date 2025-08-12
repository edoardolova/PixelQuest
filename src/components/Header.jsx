import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { SearchContext } from "../contexts/SearchContext"; 

export default function Header({ cartItems }) {
  const { search, setSearch } = useContext(SearchContext);

  const menu = [
    { id: 1, text: "home", to: "/" },
    { id: 3, text: "about us", to: "/about" },
  ];

  return (
    <nav className="navbar navbar-expand-lg bg-black bg-gradient position-sticky top-0" style={{zIndex: '100'}}>
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src="/logo.png" style={{ height: "50px" }} alt="" />
        </Link>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 mx-auto">
            {menu.map((item) => (
              <li className="nav-item" key={item.id}>
                <NavLink className="nav-link text-white fs-5" to={item.to}>
                  {item.text}
                </NavLink>
              </li>
            ))}
          </ul>

          <form className="d-flex" role="search" onSubmit={(e) => e.preventDefault()}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </form>

          <a
            className="btn btn-outline-primary position-relative"
            data-bs-toggle="offcanvas"
            href="#offcanvasExample"
            role="button"
            aria-controls="offcanvasExample"
          >
            <i className="bi bi-cart4 fs-5"></i>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-dark">
              {cartItems.length}
            </span>
          </a>
        </div>
      </div>
    </nav>
  );
}
