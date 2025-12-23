import React from "react";

export default function Footer() {
  return (
    <footer className="bg-base-200 text-base-content p-10 mt-10">
      <div className="container mx-auto grid md:grid-cols-3 gap-10 items-start">

        {/* LEFT — MAP */}
        <div className="w-full">
          <h2 className="font-bold text-lg mb-3">Location</h2>

          <div className="w-full h-48 rounded-xl overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30468.868278335437!2d88.305506!3d22.562627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277fffdf96e37%3A0x8f9eb33d4ef0df2e!2sIIEST%20Shibpur!5e0!3m2!1sen!2sin!4v1700000000000"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <p className="mt-3 text-sm opacity-70">
            Indian Institute of Engineering Science and Technology, Shibpur
          </p>
        </div>

        {/* CENTER — NAV LINKS */}
        <nav className="flex flex-col space-y-2 text-center md:text-left">
          <h2 className="font-bold text-lg mb-1">Quick Links</h2>
          <a className="link link-hover" href="#">About</a>
          <a className="link link-hover" href="#">Events</a>
          <a className="link link-hover" href="#">Sponsors</a>
          <a className="link link-hover" href="#">Accommodation</a>
          <a className="link link-hover" href="#">Contact</a>
        </nav>

        {/* RIGHT — SOCIALS */}
        <div className="text-center md:text-left">
          <h2 className="font-bold text-lg mb-3">Follow Us</h2>

          <div className="flex justify-center md:justify-start gap-4">
            {/* Twitter */}
            <a href="#">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M24 4.557c-.883.392-1.832.656-2.828..."></path>
              </svg>
            </a>

            {/* YouTube */}
            <a href="#">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M19.615 3.184c-3.604-.246-11.631..."></path>
              </svg>
            </a>

            {/* Facebook */}
            <a href="#">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="26"
                height="26"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M9 8h-3v4h3v12h5v-12..."></path>
              </svg>
            </a>
          </div>

          <p className="mt-6 text-sm opacity-70">
            © {new Date().getFullYear()} Metallum — All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
