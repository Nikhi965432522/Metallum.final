import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const events = [
    {
      category: "Technical",
      title: "Steel Plant Simulation Challenge",
      level: "Team Event",
      desc: "Solve real-world steelmaking and process optimization problems using simulation and data-driven approaches.",
      tag: "Flagship Event",
    },
    {
      category: "Technical",
      title: "Materials Characterization Quiz",
      level: "Individual / Team",
      desc: "Test your knowledge on phase diagrams, heat treatment, microstructure, corrosion, and more.",
      tag: "Quiz",
    },
    {
      category: "Workshop",
      title: "Industrial Talk & Workshop",
      level: "Open to All",
      desc: "Interact with industry experts and learn about current trends and career paths.",
      tag: "Talk + Workshop",
    },
    {
      category: "Design",
      title: "Poster & Idea Presentation",
      level: "Team Event",
      desc: "Present innovative ideas on sustainability, green steel, and advanced materials.",
      tag: "Presentation",
    },
    {
      category: "Fun",
      title: "Metallum Fun Arena",
      level: "Casual",
      desc: "Light games, quizzes, and informal activities for networking and relaxation.",
      tag: "Informal",
    },
    {
      category: "Coding / Data",
      title: "Data & AI in Metallurgy",
      level: "Team / Individual",
      desc: "Apply data analytics or ML to metallurgical datasets for prediction and optimization.",
      tag: "Tech + Data",
    },
  ];

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/327049/pexels-photo-327049.jpeg?auto=compress&cs=tinysrgb&w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 text-center max-w-3xl px-6 text-neutral-content">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-wider">
            METALLUM 2025
          </h1>
          <p className="mt-6 text-lg md:text-xl opacity-90">
            The Annual Metallurgical Fest where Innovation meets Industry.
          </p>

           <div className="mt-20 text-center">
      <Link
        to="/events"
        className="inline-flex items-center justify-center
                   btn btn-lg btn-secondary px-10 shadow-xl
                   hover:scale-90 transition-transform" onClick={() => window.scrollTo(0, 0)}
      >
        Explore Events →
      </Link>
            <button className="btn btn-outline btn-wide text-white border-white">
              Register Now
            </button>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
   {/* ================= ABOUT ================= */}
<section className="relative py-20 md:py-28 bg-base-200 overflow-hidden">

  {/* Decorative gradient blur */}
  <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
  <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />

  <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

    {/* TEXT CONTENT */}
    <div>
      <p className="uppercase tracking-[0.35em] text-xs font-semibold text-primary mb-3">
        About the Fest
      </p>

      <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
        Where <span className="text-primary">Metallurgy</span> <br />
        Meets <span className="text-secondary">Innovation</span>
      </h2>

      <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-8" />

      <p className="text-base-content/80 leading-relaxed text-lg">
        <span className="font-semibold">METALLUM</span> is the annual
        Metallurgical Engineering fest of{" "}
        <span className="font-semibold">IIEST Shibpur</span>, designed to
        celebrate innovation, industrial relevance, and cutting-edge research
        in materials science.
      </p>

      <p className="mt-4 text-base-content/70">
        The fest creates a bridge between academia and industry through
        competitions, expert talks, workshops, and hands-on problem solving.
      </p>

      {/* FEATURES */}
      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {[
          "🔧 Technical Competitions",
          "🏭 Industrial Workshops",
          "🎙️ Expert & Alumni Talks",
          "🤝 Industry Networking",
        ].map((item, i) => (
          <div
            key={i}
            className="p-5 bg-base-100/80 backdrop-blur rounded-xl shadow-md border
                       hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            {item}
          </div>
        ))}
      </div>

      {/* STATS */}
      <div className="mt-10 grid grid-cols-3 gap-6 text-center">
        <div>
          <h3 className="text-3xl font-extrabold text-primary">15+</h3>
          <p className="text-xs opacity-70 mt-1">Events</p>
        </div>
        <div>
          <h3 className="text-3xl font-extrabold text-secondary">1000+</h3>
          <p className="text-xs opacity-70 mt-1">Participants</p>
        </div>
        <div>
          <h3 className="text-3xl font-extrabold">20+</h3>
          <p className="text-xs opacity-70 mt-1">Institutes</p>
        </div>
      </div>

      {/* META */}
      <div className="mt-8 flex flex-wrap gap-4 text-sm opacity-70">
        <span>📍 IIEST Shibpur</span>
        <span>🗓️ March 2025</span>
        <span>⭐ Open to All</span>
      </div>
    </div>

    {/* IMAGE */}
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-3xl blur-2xl" />

      <img
        src="https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1200"
        alt="Metallum"
        className="relative w-full max-w-md mx-auto rounded-3xl shadow-2xl
                   hover:scale-105 transition-transform duration-500"
      />
    </div>

  </div>
</section>


      {/* ================= EVENTS ================= */}
      {/* ================= EVENTS ================= */}
{/* ================= EVENTS ================= */}
<section className="relative py-24 bg-gradient-to-b from-base-100 to-base-200 overflow-hidden">

  {/* Decorative glows */}
  <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-3xl" />
  <div className="absolute -bottom-40 right-0 w-[30rem] h-[30rem] bg-secondary/10 rounded-full blur-3xl" />

  <div className="relative max-w-7xl mx-auto px-6">

    {/* HEADER */}
    <div className="text-center max-w-3xl mx-auto mb-20">
      <p className="uppercase tracking-[0.35em] text-xs font-semibold text-primary mb-4">
        Metallum 2025
      </p>

      <h2 className="text-4xl md:text-6xl font-extrabold mb-6">
        Events & Competitions
      </h2>

      <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-6" />

      <p className="text-base-content/70 text-lg">
        A curated mix of technology, creativity, learning, and fun.
      </p>
    </div>

    {/* EVENTS GRID */}
    <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
      {events.map((event, index) => (
        <div
          key={index}
          className="group relative bg-base-100/80 backdrop-blur
                     border border-base-300 rounded-3xl shadow-lg
                     hover:shadow-2xl transition-all duration-300
                     hover:-translate-y-3 hover:border-primary overflow-hidden"
        >
          <div className="h-1.5 bg-gradient-to-r from-primary to-secondary" />

          <div className="p-7 flex flex-col h-full">
            <div className="flex justify-between items-center mb-5">
              <span className="px-4 py-1 text-xs font-semibold rounded-full bg-primary/10 text-primary">
                {event.category}
              </span>
              <span className="text-xs opacity-70">
                {event.level}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition">
              {event.title}
            </h3>

            <p className="text-sm text-base-content/80 leading-relaxed mb-8">
              {event.desc}
            </p>

            {/* CARD FOOTER */}
            <div className="mt-auto flex justify-between items-center pt-5 border-t">
              <span className="text-xs uppercase tracking-wide opacity-10">
                {event.tag}
              </span>

              <Link
                to="/events"
                className="btn btn-sm btn-outline btn-primary
                           group-hover:btn-primary
                           group-hover:text-white transition"
              >
                Explore →
              </Link>
            </div>
          </div>

          <div className="absolute inset-0 opacity-0 group-hover:opacity-10
                          transition bg-gradient-to-br
                          from-primary/10 to-secondary/10 pointer-events-none" />
        </div>
      ))}
    </div>

    {/* SECTION CTA */}
    <div className="mt-20 text-center">
      <Link
        to="/events"
        className="inline-flex items-center justify-center
                   btn btn-lg btn-primary px-10 shadow-xl
                   hover:scale-105 transition-transform" onClick={() => window.scrollTo(0, 0)}
      >
        View All Events →
      </Link>
      
      


      <p className="mt-6 text-sm opacity-70">
        📢 Schedules, prizes & registrations will be announced soon.
      </p>
    </div>


{/* ================= GALLERY / HIGHLIGHTS ================= */}
<section className="relative py-28 bg-base-100 overflow-hidden">

  {/* Soft background glow */}
  <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-3xl" />

  <div className="relative max-w-6xl mx-auto px-6">

    {/* Section Header */}
    <div className="text-center mb-16">
      <p className="uppercase tracking-[0.35em] text-xs font-semibold text-primary mb-3">
        Metallum Moments
      </p>
      <h2 className="text-4xl md:text-5xl font-extrabold">
        Past Highlights
      </h2>
      <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-5 rounded-full" />
    </div>

    {/* CAROUSEL */}
    <div className="carousel w-full rounded-3xl overflow-hidden shadow-2xl group">

      {/* SLIDE 1 */}
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src="https://img.daisyui.com/images/stock/photo-1625726411847-8cbb60cc71e6.webp"
          className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Controls */}
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 flex justify-between">
          <a href="#slide4" className="btn btn-circle btn-outline bg-white/20 backdrop-blur hover:bg-primary hover:text-white">❮</a>
          <a href="#slide2" className="btn btn-circle btn-outline bg-white/20 backdrop-blur hover:bg-primary hover:text-white">❯</a>
        </div>
      </div>

      {/* SLIDE 2 */}
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src="https://img.daisyui.com/images/stock/photo-1609621838510-5ad474b7d25d.webp"
          className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 flex justify-between">
          <a href="#slide1" className="btn btn-circle btn-outline bg-white/20 backdrop-blur hover:bg-primary hover:text-white">❮</a>
          <a href="#slide3" className="btn btn-circle btn-outline bg-white/20 backdrop-blur hover:bg-primary hover:text-white">❯</a>
        </div>
      </div>

      {/* SLIDE 3 */}
      <div id="slide3" className="carousel-item relative w-full">
        <img
          src="https://img.daisyui.com/images/stock/photo-1414694762283-acccc27bca85.webp"
          className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 flex justify-between">
          <a href="#slide2" className="btn btn-circle btn-outline bg-white/20 backdrop-blur hover:bg-primary hover:text-white">❮</a>
          <a href="#slide4" className="btn btn-circle btn-outline bg-white/20 backdrop-blur hover:bg-primary hover:text-white">❯</a>
        </div>
      </div>

      {/* SLIDE 4 */}
      <div id="slide4" className="carousel-item relative w-full">
        <img
          src="https://img.daisyui.com/images/stock/photo-1665553365602-b2fb8e5d1707.webp"
          className="w-full h-[420px] object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 flex justify-between">
          <a href="#slide3" className="btn btn-circle btn-outline bg-white/20 backdrop-blur hover:bg-primary hover:text-white">❮</a>
          <a href="#slide1" className="btn btn-circle btn-outline bg-white/20 backdrop-blur hover:bg-primary hover:text-white">❯</a>
        </div>
      </div>

    </div>

    {/* Hint */}
    <p className="mt-8 text-center text-sm opacity-70">
      Hover to pause • Click arrows to navigate
    </p>

  </div>
</section>

  </div>
</section>


    </>
  );
}
