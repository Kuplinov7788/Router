import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <header className="header">
        <ul>
          <li>
            <a className="header-link" href="">
              Home
            </a>
          </li>
          <li>
            <a className="header-link" href="">
              About
            </a>
          </li>
          <li>
            <Link to={"/about"}>about</Link>
          </li>
        </ul>
      </header>
    </div>
  );
};

export default Navbar;
