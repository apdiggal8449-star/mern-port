import React from "react";
import "./Menus.css";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import {
  FcAbout,
  FcBiotech,
  FcBusinessContact,
  FcHome,
  FcPortraitMode,
  FcReadingEbook,
  FcVideoProjector,
} from "react-icons/fc";

const Menus = ({ toggle }) => {
  return (
    <>
      {toggle ? (
        <>
          {/* Zoom effect */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
            className="navbar-profile-pic"
          >
            <img
              src="./j.jpg"
              alt="profile pic"
            />
          </motion.div>

          {/* Fade from left */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="nav-items"
          >
            <div className="nav-item">
              <div className="nav-link">
                <Link to="home" spy smooth offset={-100} duration={100}>
                  <FcHome />
                  Home
                </Link>
              </div>
              <div className="nav-link">
                <Link to="about" spy smooth offset={-100} duration={100}>
                  <FcAbout />
                  About
                </Link>
              </div>
              <div className="nav-link">
                <Link to="education" spy smooth offset={-100} duration={100}>
                  <FcReadingEbook />
                  Education
                </Link>
              </div>
              <div className="nav-link">
                <Link to="techstack" spy smooth offset={-100} duration={100}>
                  <FcBiotech />
                  Tech Stack
                </Link>
              </div>
              <div className="nav-link">
                <Link to="projects" spy smooth offset={-100} duration={100}>
                  <FcVideoProjector />
                  Projects
                </Link>
              </div>
              <div className="nav-link">
                <Link to="work" spy smooth offset={-100} duration={100}>
                  <FcPortraitMode />
                  Work Experince
                </Link>
              </div>
              <div className="nav-link">
                <Link to="contact" spy smooth offset={-100} duration={100}>
                  <FcBusinessContact />
                  Contact
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      ) : (
        <>
          <div className="nav-items">
            <div className="nav-item">
              <div className="nav-link">
                <Link to="home" spy smooth offset={-100} duration={100}>
                  <FcHome />
                </Link>
              </div>
              <div className="nav-link">
                <Link to="about" spy smooth offset={-100} duration={100}>
                  <FcAbout />
                </Link>
              </div>
              <div className="nav-link">
                <Link to="education" spy smooth offset={-100} duration={100}>
                  <FcReadingEbook />
                </Link>
              </div>
              <div className="nav-link">
                <Link to="techstack" spy smooth offset={-100} duration={100}>
                  <FcBiotech />
                </Link>
              </div>
              <div className="nav-link">
                <Link to="projects" spy smooth offset={-100} duration={100}>
                  <FcVideoProjector />
                </Link>
              </div>
              <div className="nav-link">
                <Link to="work" spy smooth offset={-100} duration={100}>
                  <FcPortraitMode />
                </Link>
              </div>
              <div className="nav-link">
                <Link to="contact" spy smooth offset={-100} duration={100}>
                  <FcBusinessContact />
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Menus;