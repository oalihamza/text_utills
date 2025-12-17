import React, { useState } from "react";
import logo from "../logo.svg";
// import '../nav.css';
import Alert from "./alert";
import {
  Link,
} from "react-router-dom";
function Navbar({ title, showalert, alerts }) {
  const [mode, setMode] = useState({
    body: "bg-white",
    text: "text-dark",
    body1: "white",
  });
  const [col, setCol] = useState("black");

  const colochange = (c, textColor) => {
    setMode({ body: `bg-${c}`, text: `text-${textColor}`, body1: c });
    showalert(`${c} color applied successfully`, "success");
    setCol(textColor);
  };

  const colors = [
    { name: "Red", bg: "danger", text: "white" },
    { name: "Blue", bg: "primary", text: "white" },
    { name: "Black", bg: "dark", text: "white" },
    { name: "Yellow", bg: "warning", text: "dark" },
  ];

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg ${mode.body} ${mode.text}`}
        style={{ backgroundColor: mode.body1 }}
      >
        <div className="container-fluid">
          <img
            className="logo1 me-3"
            src={logo}
            alt="Company Logo"
            style={{ height: "40px" }}
          />
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className={`nav-link active text-${col}`}
                  aria-current="page"
                  to="/about"
                >
                  About
                </Link>
              </li>

              <li className="nav-item">
                <a className={`nav-link text-${col}`} href="/">
                  {title ? title.strMeal : "Loading..."}
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className={`nav-link dropdown-toggle active text-${col}`}
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Dropdown
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="/action">
                      Action
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/">
                      Another action
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/">
                      Something else here
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>

            {/* Color Buttons */}
            <div className="d-flex align-items-center gap-2 me-3">
              {colors.map((color) => (
                <button
                  key={color.name}
                  className={`btn btn-sm btn-${color.bg} rounded`}
                  onClick={() => colochange(color.bg, color.text)}
                  title={`Switch to ${color.name}`}
                />
              ))}
            </div>

            {/* Dark Mode Toggle */}
            <div className="form-check form-switch me-3">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="switchCheckChecked"
                onChange={() => colochange("dark", "white")}
              />
              <label
                className={`form-check-label text-${col}`}
                htmlFor="switchCheckChecked"
              >
                Enable Dark Mode
              </label>
            </div>

            {/* Search Form */}
            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>

      {/* Alert Section */}
      <div className="container mt-2 mb-3">
        <Alert alerts={alerts} />
      </div>

      {/* Meal Cards */}
      <div className="meal-container container">
        {title &&
          title.map((meal) => (
            <div
              key={meal.idMeal}
              className="meal-card card shadow-sm mb-3 p-3"
            >
              <h5 className="mb-2">{meal.strMeal}</h5>
              <p className="mb-1">
                <strong>Category:</strong> {meal.strCategory}
              </p>
              <p className="mb-1">
                <strong>Area:</strong> {meal.strArea}
              </p>
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="img-fluid rounded"
              />
            </div>
          ))}
      </div>
    </>
  );
}

export default Navbar;
