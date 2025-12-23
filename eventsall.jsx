import React, { useState } from "react";

function EventsAll() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleRegister = (event) => {
    alert(`Register clicked for: ${event.title}`);
  };

  const events = [
    {
      id: 1,
      title: "Steel Quest",
      category: "Technical",
      description: "A technical quiz based on metallurgy and materials science.",
      details:
        "Covers physical metallurgy, steelmaking, thermodynamics and industrial practices.",
      image:
        "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg",
    },
    
      
 {
  id: 2,
  title: "Chess Tournament",
  category: "Indoor Games",
  description: "Strategic chess competition testing logic and patience.",
  details: "Open to all skill levels with knockout and league formats.",
  image: "./src./photoes/chess.png",
}

  
    ,
    {
      id: 3,
      title: "Metallica Night",
      category: "Cultural",
      description: "Music, dance, and live performances.",
      details:
        "DJ night, band performances and cultural showcases.",
      image:
        "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg",
    },
    {
      id: 4,
      title: "Workshop on AI in Metallurgy",
      category: "Workshop",
      description: "AI & ML applications in metallurgy.",
      details:
        "Learn defect detection, process optimization and predictive maintenance.",
      image:
        "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
    },
  ];

  return (
    <div className="min-h-screen bg-base-200 px-6 py-12">

      {/* PAGE TITLE */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">All Events</h1>
        <p className="opacity-70 mt-2">
          Each event has More Info and Register buttons
        </p>
      </div>

      {/* EVENTS GRID */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-base-100 rounded-xl shadow-lg overflow-hidden"
          >
            {/* IMAGE */}
            <div className="relative h-48">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 badge badge-primary">
                {event.category}
              </span>
            </div>

            {/* CONTENT */}
            <div className="p-6 flex flex-col">
              <h2 className="text-xl font-bold mb-2">
                {event.title}
              </h2>

              <p className="text-sm opacity-70 mb-6">
                {event.description}
              </p>

              {/* 👇 BOTH BUTTONS (ALWAYS PRESENT) */}
              <div className="mt-auto flex gap-3">
                <button
                  className="btn btn-outline btn-primary btn-sm flex-1"
                  onClick={() => setSelectedEvent(event)}
                >
                  More Info
                </button>

                <button
                  className="btn btn-primary btn-sm flex-1"
                  onClick={() => handleRegister(event)}
                >
                  Register
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FULL SCREEN MODAL */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedEvent(null)}
          />

          <div className="relative z-10 w-full h-full bg-base-100 overflow-y-auto">
            <div className="relative h-72">
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />

              <button
                className="absolute top-4 right-4 btn btn-circle btn-sm  bg-black/50 text-white hover:bg-black/70"
                onClick={() => setSelectedEvent(null)}
              >
                ✕
              </button>

              <div className="absolute bottom-4 left-6 text-white">
                <span className="badge badge-primary mb-2">
                  {selectedEvent.category}
                </span>
                <h2 className="text-3xl font-bold">
                  {selectedEvent.title}
                </h2>
              </div>
            </div>

            <div className="p-8 max-w-4xl mx-auto">
              <p className="text-lg opacity-80 mb-8">
                {selectedEvent.details}
              </p>

              <button
                className="btn btn-primary"
                onClick={() => handleRegister(selectedEvent)}
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EventsAll;
