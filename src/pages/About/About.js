import React from "react";
import "./About.css";
import { motion } from "framer-motion";

const About = () => {
  // Container animation
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        duration: 0.8,
      },
    },
  };

  // Child animation
  const item = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 120 } },
  };

  return (
    <motion.div
      className="about"
      id="about"
      variants={container}
      initial="hidden"
      animate="show"
    >
      <div className="row align-items-center">
        {/* Image */}
        <motion.div className="col-md-6 about-img" variants={item}>
          <motion.img
            src="./j.jpg"
            alt="profile_pic"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 150 }}
          />
        </motion.div>

        {/* Text */}
        <motion.div className="col-md-6 about-content" variants={item}>
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
          >
            About Me
          </motion.h1>
          <motion.p
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 120 }}
          >
            My name is Aakash and I have completed my BCA from Vinayak Vidhyapeeth (NH road Modipuram) college. I am a full stack developer.
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;