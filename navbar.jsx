import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );
  const [menuOpen, setMenuOpen] = useState(false);

  /* Apply theme globally */
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  /* Prevent scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    
    { name: "Sponsors", path: "/sponsors" },
    { name: "Team", path: "/team" },
   

  ];

  return (
    <>
      {/* NAVBAR */}
      <div className="navbar bg-base-100/80 backdrop-blur-lg fixed top-0 left-0 right-0 z-50 px-4 md:px-8 shadow">

        {/* LEFT */}
        <div className="navbar-start">
          <button
            onClick={() => setMenuOpen(true)}
            className="btn btn-ghost lg:hidden"
          >
            ☰
          </button>

          <ul className="menu menu-horizontal hidden lg:flex gap-2 font-medium">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className="hover:bg-primary hover:text-white rounded-lg transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CENTER */}
        <div className="navbar-center">
          <span className="relative text-2xl font-semibold tracking-wide group cursor-pointer">
            Metallum
            <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
          </span>
        </div>

        {/* RIGHT */}
        <div className="navbar-end gap-3">
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-circle"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          <button className="hidden sm:block btn rounded-full px-6 border border-primary text-primary hover:bg-primary hover:text-white transition">
            Login
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 bg-base-100 z-[100] flex flex-col items-center justify-center gap-8 text-xl font-semibold">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-6 right-6 text-3xl"
          >
            ✕
          </button>

          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="px-8 py-3 rounded-xl hover:bg-primary hover:text-white transition"
            >
              {item.name}
            </Link>
          ))}

          <button className="btn px-10 rounded-full bg-primary text-white">
            Login
          </button>
        </div>
      )}
    </>
  );
}
