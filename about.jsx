import React from "react";

export default function About() {
  return (
    <div className="bg-base-200 min-h-screen py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-14">
          {/* TEXT CONTENT */}
          <div className="max-w-2xl lg:text-left text-center">
            <p className="uppercase tracking-[0.25em] text-xs md:text-sm font-semibold text-primary">
              About The Fest
            </p>

            <h1 className="text-3xl md:text-5xl font-extrabold my-4">
              What is METALLUM?
            </h1>

            <p className="text-sm md:text-lg leading-relaxed opacity-90">
              METALLUM is the annual Metallurgical Engineering fest of{" "}
              <span className="font-semibold">IIEST Shibpur</span>, celebrating
              innovation, research, and advancements in materials & metallurgical
              science. It brings together students, industry professionals, and
              researchers from all over India for a series of competitions,
              workshops, industrial talks, and exhibitions.
            </p>

            <p className="mt-4 text-sm md:text-lg opacity-90">
              The fest aims to bridge the gap between academia and industry,
              giving students exposure to real-world applications in manufacturing,
              steelmaking, materials testing, sustainability, and industrial
              problem-solving.
            </p>

            {/* KEY HIGHLIGHTS */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-base">
              <div className="p-4 bg-base-100 rounded-xl shadow-sm border border-base-300">
                🔧 Technical Competitions
              </div>
              <div className="p-4 bg-base-100 rounded-xl shadow-sm border border-base-300">
                🏭 Industrial Workshops
              </div>
              <div className="p-4 bg-base-100 rounded-xl shadow-sm border border-base-300">
                🎙️ Expert Talks & Panels
              </div>
              <div className="p-4 bg-base-100 rounded-xl shadow-sm border border-base-300">
                🤝 Networking with Industry
              </div>
            </div>

            {/* INFO */}
            <div className="mt-8 md:mt-10 flex flex-wrap justify-center lg:justify-start gap-4 md:gap-6 text-xs md:text-sm opacity-70">
              <span>📍 IIEST Shibpur</span>
              <span>🗓️ March 2025</span>
              <span>⭐ Open to All Departments</span>
            </div>
          </div>

          {/* IMAGE */}
          <div className="w-full flex justify-center">
            <img
              src="https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1200"
              className="w-full max-w-md rounded-2xl shadow-xl border border-base-300"
              alt="Metallum Fest"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
