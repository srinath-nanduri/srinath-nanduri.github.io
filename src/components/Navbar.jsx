// import { NavLink } from "react-router-dom";
// import "./Navbar.css";

// function Navbar() {
//   const navItems = [
//     { name: "About", path: "/" },
//     { name: "Why Not?", path: "/whynot" },
//     { name: "Online", path: "/online" },
//     { name: "Clicks", path: "/clicks" },
//     { name: "Contact", path: "/contact" },
//   ];

//   return (
//     <nav className="navbar">
//       <div className="nav-container">

//         {/* <div className="nav-logo">
//           My Portfolio
//         </div> */}

//         <div className="nav-links">
//           {navItems.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               end={item.path === "/"}
//               className={({ isActive }) =>
//                 isActive ? "nav-link active" : "nav-link"
//               }
//             >
//               {item.name}
//             </NavLink>
//           ))}
//         </div>

//       </div>
//     </nav>
//   );
// }

// export default Navbar;



import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

const validPaths = [
  "/",
  "/whynot",
  "/online",
  "/clicks",
  "/contact",
  "/infosys",
  "/maruti-suzuki",
  "/onix",
  "/voyaah",
  "/brillio",
];

  const isNotFound = !validPaths.includes(location.pathname) || location.pathname === "/contact" || location.pathname === "/clicks";

  const navItems = [
    { name: "About", path: "/" },
    { name: "Why Not?", path: "/whynot" },
    // { name: "Online", path: "/online" },
    { name: "Clicks", path: "/clicks" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className={`navbar ${isNotFound ? "navbar-404" : ""}`}>
      <div className="nav-container">

        <div className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;