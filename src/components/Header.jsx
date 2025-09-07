import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";
import { IMAGE_BASE_URL } from "../utility/constraints";
import logoImg from "../assets/logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const navigate = useNavigate();
  // let location = useLocation();
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleNavigate(url) {
    navigate(url);
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo_box">
          <Link to="/">
            <img className="logo" src={logoImg} alt="logo" />
          </Link>
        </div>
        <button className="menu_icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX size={30} /> : <FiMenu size={30} />}
        </button>
        <nav ref={menuRef} className={`nav_items ${menuOpen ? "open" : ""}`}>
          <ul className="all-nav-links">
            <li>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="about-us" onClick={() => setMenuOpen(false)}>
                About Us
              </NavLink>
            </li>
            <li
              className="services-dropdown"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                className="dropdown-toggle"
                onClick={() => setServicesOpen((open) => !open)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  font: "inherit",
                  padding: 0,
                }}
              >
                Services{" "}
                <IoIosArrowDown
                  style={{
                    marginLeft: 4,
                    transform: servicesOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s",
                  }}
                />
              </button>
              <ul className={`dropdown-menu${servicesOpen ? " show" : ""}`}>
                <li>
                  <NavLink
                    to="/services/corporate-service"
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    Corporate & Mice
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services/study-tours"
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    Students Group
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services/trade-fair"
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    Trade Fair
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services/case-study"
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    Case Study
                  </NavLink>
                </li>

                {/* <li>
                  <NavLink to="/services/mice-tours" onClick={() => { setMenuOpen(false); setServicesOpen(false); }}>
                    MICE
                  </NavLink>
                </li> */}
                <li>
                  <NavLink
                    to="/services/business-tours"
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    Business
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/services/holiday-packages"
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    Holiday
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services/visa-tours"
                    onClick={() => {
                      setMenuOpen(false);
                      setServicesOpen(false);
                    }}
                  >
                    Visa
                  </NavLink>
                </li>
              </ul>
            </li>

            <li>
              <NavLink to="contact-us" onClick={() => setMenuOpen(false)}>
                Contact Us
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
