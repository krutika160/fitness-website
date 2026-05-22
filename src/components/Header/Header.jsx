import "./Header.css";

import {
  FaChevronDown,
  FaSearch,
  FaTh
} from "react-icons/fa";

function Header() {

  return (

    <header className="header">

      <div className="container header-main">

      {/* Logo */}

      <div className="logo">
        <img src="src/assets/images/logo.png" alt="logo" />
      </div>

      {/* Navbar */}

      <nav className="nav">

        <ul>

          {/* Home */}

          <li className="dropdown-nav active">

            <a href="#">
              Home
              <FaChevronDown className="chevron-icon" />
            </a>

            <ul className="submenu">

              <li>
                <a href="#">
                  Default Home
                </a>
              </li>

              <li>
                <a href="#">
                  Home Dark
                </a>
              </li>

              <li>
                <a href="#">
                  Home Default One Page
                </a>
              </li>

              <li>
                <a href="#">
                  Home Dark One Page
                </a>
              </li>

              <li>
                <a href="#">
                  Home Light One Page
                </a>
              </li>

            </ul>

          </li>

          {/* Pages */}

          <li className="dropdown-nav">

            <a href="#">
              Pages
              <FaChevronDown className="chevron-icon" />
            </a>

            <ul className="submenu">

              <li><a href="#">Shop</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Schedule</a></li>
              <li><a href="#">BMI</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Testimonials</a></li>

            </ul>

          </li>

          {/* Services */}

          <li className="dropdown-nav">

            <a href="#">
              Services
              <FaChevronDown className="chevron-icon" />
            </a>

            <ul className="submenu">

              <li><a href="#">Services</a></li>
              <li><a href="#">Single Service</a></li>

            </ul>

          </li>

          {/* Normal Menu */}

          <li>
            <a href="#">
              Trainers
            </a>
          </li>

          <li>
            <a href="#">
              Blog
            </a>
          </li>

          <li>
            <a href="#">
              Contact
            </a>
          </li>

        </ul>

        {/* Right Icons */}

        <div className="right-icons">

          <div className="search-icon">
            <FaSearch />
          </div>

          <div className="grid-icon">
            <FaTh />
          </div>

        </div>

      </nav>
      </div>


    </header>

  );
}

export default Header;