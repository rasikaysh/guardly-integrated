import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import ServiceDetails from "./pages/ServiceDetails";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Chatbot from "./components/Chatbot";
import Contact from "./components/Contact";
import AnimatedBackground from "./components/AnimatedBackground";

import Scan from "./pages/Scan";

import "./App.css";

function Home() {
  return (
    <div className="app">
      <AnimatedBackground />
      <Hero />
      <About />
      <Services />
      <Contact />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      {/* Navbar visible on all pages */}
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/chatbot" element={<Chatbot />} />

        <Route path="/scan" element={<Scan />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;