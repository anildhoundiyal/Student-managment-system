import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div style={{}}
      className={`min-h-screen px-6 py-16 transition ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      {/* Toggle Theme Button */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-5 py-2 rounded-lg bg-cyan-500 text-white font-semibold shadow hover:bg-cyan-600 transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center max-w-4xl mx-auto"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold text-cyan-500 mb-4 tracking-wide">
          Student Management Dashboard
        </h1>
        <p className="text-lg md:text-xl opacity-80 leading-relaxed">
          A modern dashboard app built using <span className="font-semibold text-cyan-400">React</span>,  
          <span className="font-semibold text-indigo-400"> Redux Toolkit</span>,  
          and public API integration.
        </p>
      </motion.div>

      {/* About Developer Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mt-16 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold text-cyan-400">👨‍💻 About the Developer</h2>

        <p className="mt-4 text-lg leading-relaxed opacity-90">
          Hi, I'm <span className="text-cyan-300 font-semibold">Anil Dhoundiyal</span>,  
          a Frontend Developer from Delhi, India.  
          I love building responsive and clean UI using  
          <span className="font-semibold text-cyan-300"> React.js</span>,  
          <span className="font-semibold text-cyan-300"> JavaScript</span>,  
          and <span className="font-semibold text-cyan-300"> Tailwind CSS</span>.  
        </p>

        <p className="mt-2 opacity-80">
          This dashboard project is made as part of my internship learning and to improve real-world API integration & state management skills.
        </p>
      </motion.div>

      {/* Project Details */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mt-20 max-w-4xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-cyan-400 text-center mb-6">
          📘 What This Project Does
        </h2>

        <div
          className={`p-6 rounded-xl shadow-lg ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <ul className="space-y-4 text-lg">
            <li>✔ Fetches student data from a public API using <strong>useEffect</strong></li>
            <li>✔ Shows list of students with name, email & country</li>
            <li>✔ Dynamic student profile page using <strong>React Router</strong></li>
            <li>✔ Add/remove favorites using <strong>Redux Toolkit</strong></li>
            <li>✔ Responsive UI designed with <strong>Tailwind CSS</strong></li>
            <li>✔ Dark/Light theme toggle using <strong>useState</strong></li>
          </ul>
        </div>
      </motion.div>

      {/* API Details */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="mt-20 max-w-4xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-cyan-400 text-center mb-6">
          🌍 API Used (RandomUser API)
        </h2>

        <div
          className={`p-6 rounded-xl shadow-lg ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <p className="text-lg opacity-90">
            The app uses the <strong>RandomUser API</strong> to generate realistic student data.
          </p>

          <p className="mt-4 opacity-80">API Provides:</p>
          <ul className="list-disc pl-6 mt-2">
            <li>Name</li>
            <li>Email</li>
            <li>Country</li>
            <li>City</li>
            <li>Age</li>
            <li>Phone</li>
            <li>Profile Image</li>
          </ul>

          <p className="mt-4 opacity-80">
            All this information is displayed on the Student Details Page.
          </p>
        </div>
      </motion.div>

      {/* CTA Button */}
      <div className="mt-16 text-center">
        <Link
          to="/students"
          className="px-10 py-3 text-xl font-semibold rounded-lg bg-cyan-500 text-white shadow hover:bg-cyan-600 transition"
        >
          View Students →
        </Link>
      </div>
    </div>
  );
}
