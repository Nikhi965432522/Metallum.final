import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Homepage/navbar.jsx";
import Footer from "./Homepage/footer.jsx";

import Home from "./Homepage/home.jsx";
import About from "./Homepage/about.jsx";

import EventsAll from "./components/eventsall.jsx";
import Sponsors from "./components/sponsors.jsx";
import Team from "./components/team.jsx";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page Content */}
      <div className="flex-grow pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<EventsAll />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/team" element={<Team />} /> {/* ✅ FIXED */}
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;