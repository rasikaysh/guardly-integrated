import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

// framer-motion offers a factory for animating custom components
const MotionNavLink = motion(NavLink);
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        <motion.div
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="logo-icon">🛡️</span>
          <span className="logo-text">GuardDLY</span>
        </motion.div>

       <ul className="nav-links">
  <li>
    <MotionNavLink
      to="/"
      className="nav-link"
      end
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Home
    </MotionNavLink>
  </li>

  <li>
    <MotionNavLink
      to="/scan"
      className="nav-link"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Scan
    </MotionNavLink>
  </li>

  <li>
    <MotionNavLink
      to="/chatbot"
      className="nav-link"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Chatbot
    </MotionNavLink>
  </li>

  <li>
    <MotionNavLink
      to="/dashboard"
      className="nav-link"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Dashboard
    </MotionNavLink>
  </li>

  <li>
    <MotionNavLink
      to="/#contact"
      className="nav-link"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      Contact
    </MotionNavLink>
  </li>
</ul>

        <div className="nav-auth">
          <motion.button
            className="btn-signin"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign In
          </motion.button>
          <motion.button
            className="btn-signup"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign Up
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
