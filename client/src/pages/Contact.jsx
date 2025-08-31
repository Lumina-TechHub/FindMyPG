import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Contact() {
  const [form, setForm] = useState({ email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1500&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        width: "100vw",
      }}
    >
      {/* Overlay for blur and color */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-blue-900/70 to-slate-900/80 backdrop-blur-sm z-0" />

      {/* Decorative SVG graphics */}
      <svg
        className="absolute top-0 left-0 w-full h-full z-0"
        viewBox="0 0 1440 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ pointerEvents: "none" }}
      >
        <path
          fill="#6366f1"
          fillOpacity="0.2"
          d="M0,160L60,165.3C120,171,240,181,360,165.3C480,149,600,107,720,117.3C840,128,960,192,1080,218.7C1200,245,1320,235,1380,229.3L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
        />
      </svg>

      <Navbar></Navbar>

      {/* Main content: left message + right contact box */}
      <div className="relative z-10 flex w-full max-w-4xl items-center justify-between">
        {/* Left side message */}
        <div className="hidden md:flex flex-col justify-center items-start w-1/2 pr-8 animate-fade-in-left">
          <h2 className="text-4xl font-bold text-white mb-6">Got a question?</h2>
          <p className="text-xl text-blue-200 mb-8">
            Drop us a message, we’d love to connect.
          </p>
          <div className="mt-4 space-y-3">
            <div className="flex items-center text-white">
              <span className="mr-2 text-xl">📧</span>
              <a href="mailto:lumina.support@email.com" className="underline hover:text-blue-300">
                lumina.support@email.com
              </a>
            </div>
            <div className="flex items-center text-white">
              <span className="mr-2 text-xl">📞</span>
              <a href="tel:+911234567890" className="underline hover:text-blue-300">
                +91 12345 67890
              </a>
            </div>
          </div>
          <div className="mt-8">
            <p className="text-blue-200 mb-2">
              If you have time, please fill the feedback form to help us to improve our website:
            </p>
            <a
              href="https://forms.gle/pHVLYJKY9fgqR8qf6"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              Feedback Form
            </a>
          </div>
        </div>

        {/* Contact box slides in from right */}
        <div className="w-full md:w-1/2 animate-slide-in-right">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
            <h1 className="text-3xl font-bold text-white mb-4 text-center">
              Contact Us
            </h1>
            <p className="text-gray-300 mb-6 text-center">
              If you face any problem, please write to us below.
            </p>
            {submitted ? (
              <div className="bg-green-500/20 p-3 rounded-lg border border-green-500/30 text-green-200 text-sm mb-4 text-center">
                Thank you for contacting us! We'll get back to you soon.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white mb-2" htmlFor="email">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Your email address"
                  />
                </div>
                <div>
                  <label className="block text-white mb-2" htmlFor="message">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full p-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    rows={5}
                    placeholder="Describe your problem"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-blue-500 to-purple-600 
                             hover:from-blue-600 hover:to-purple-700 transition-all duration-300 
                             shadow-lg hover:shadow-xl text-white hover:scale-105 transform"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>
        {`
          .animate-slide-in-right {
            animation: slideInRight 1s cubic-bezier(.68,-0.55,.27,1.55) forwards;
          }
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(100px);}
            to { opacity: 1; transform: translateX(0);}
          }
          .animate-fade-in-left {
            animation: fadeInLeft 1s cubic-bezier(.68,-0.55,.27,1.55) forwards;
          }
          @keyframes fadeInLeft {
            from { opacity: 0; transform: translateX(-100px);}
            to { opacity: 1; transform: translateX(0);}
          }
        `}
      </style>
    </div>
  );
}