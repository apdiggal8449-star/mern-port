import React from "react";
import { useTheme } from "../../context/ThemeContext";
import Typewriter from "typewriter-effect";
import Resume from "../../assets/docs/resume.pdf"; // ⚠️ You may want to replace .txt with .pdf
import { BsFillMoonStarsFill, BsFillSunFill } from "react-icons/bs";
import { motion } from "framer-motion"; // ✅ Replacing react-reveal/Fade
import "./home.css";

const Home = () => {
  const [theme, setTheme] = useTheme();

  // ✅ Toggle theme handler
  const handleTheme = () => {
    setTheme((prevState) => (prevState === "light" ? "dark" : "light"));
  };

  return (
    <>
      <div className="container-fluid home-container" id="home">
        {/* 🌗 Theme toggle button */}
        {/*<div className="theme-btn" onClick={handleTheme}>
          {theme === "light" ? (
            <BsFillMoonStarsFill size={30} />
          ) : (
            <BsFillSunFill size={30} />
          )}
        </div>*/}

        <div className="container home-content">
          {/* 👋 Intro with animation */}
          <motion.div
            initial={{ opacity: 0, x: 50 }} // starts faded & shifted right
            animate={{ opacity: 1, x: 0 }} // moves into place
            transition={{ duration: 0.8 }}
          >
            <h2>Hi 👋 I'm a</h2>
            <h1>
              <Typewriter
                options={{
                  strings: [
                    "FullStack Developer!",
                    "Mern Stack Developer!",
                    "React Native Developer!",
                  ],
                  autoStart: true,
                  loop: true,
                }}
              />
            </h1>
          </motion.div>

          {/* 📄 Buttons (Hire Me + Resume) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="home-buttons"
          >
            {/* WhatsApp Hire Me button */}
            <a
              className="btn btn-hire"
              href="https://api.whatsapp.com/send?phone=8449323438"
              rel="noreferrer"
              target="_blank"
            >
              Hire Me
            </a>

            {/* Resume download button */}
            <a className="btn btn-cv" href={Resume} download="your_name.pdf">
              My Resume
            </a>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default Home;