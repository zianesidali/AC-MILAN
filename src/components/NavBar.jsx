import { useState, useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import milanlogo from "../assets/acm_125_years.png";
import SignIn from "../pages/SignIn";
import { useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", path: "/", key: 1 },
  { name: "Squad", path: "/squad", key: 2 },
  { name: "Fixtures", path: "/fixtures", key: 3 },
];

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" }); // Detect mobile screen sizes

  // Close menu when switching to larger screen
  useEffect(() => {
    if (!isMobile) {
      setIsOpen(false);
    }
  }, [isMobile]);

  // Routing
  const navigate = useNavigate();

  return (
    <header style={{ height: 70 }} className="flex">
      <div className="container">
        <div className="flex menu">
          <div
            className="flex ham-menu hidden"
            onClick={() => setIsOpen((isOpen) => !isOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
          <img src={milanlogo} alt="" height={60} />
        </div>
        <ul className={`flex ${isOpen ? "" : "hidden"}`}>
          {navItems.map((link) => (
            <NavLink name={link.name} path={link.path} key={link.key} />
          ))}
        </ul>
        <div className="userIcon">
          <button onClick={() => navigate("/SignIn")}>
            <div>
              <UserIcon />
            </div>
            <span>My Account</span>
          </button>
        </div>
      </div>
    </header>
  );
}

function NavLink({ name, path }) {
  return (
    <li className="flex">
      <a href={path}>{name}</a>
    </li>
  );
}

function UserIcon() {
  return (
    <svg
      style={{ height: 14, fill: "white" }}
      xmlns="http://www.w3.org/2000/svg"
      id="icon"
      viewBox="0 0 12 14"
    >
      <g>
        <path
          fill-rule="nonzero"
          stroke-width=".5"
          d="M11 12.455a.55.55 0 0 1-.556.545.55.55 0 0 1-.555-.545c0-2.109-1.742-3.819-3.889-3.819s-3.889 1.71-3.889 3.819a.55.55 0 0 1-.555.545.55.55 0 0 1-.556-.545c0-2.712 2.239-4.91 5-4.91s5 2.198 5 4.91zM6 7C4.313 7 2.944 5.657 2.944 4S4.313 1 6 1s3.056 1.343 3.056 3S7.687 7 6 7zm0-1.09c1.074 0 1.944-.855 1.944-1.91S7.074 2.09 6 2.09c-1.074 0-1.944.855-1.944 1.91S4.926 5.91 6 5.91z"
        ></path>
      </g>
    </svg>
  );
}

export default NavBar;
