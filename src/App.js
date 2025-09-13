import React from "react";
import { useTheme } from "./context/ThemeContext";
import ScrollToTop from "react-scroll-to-top";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { motion } from "framer-motion";

// Components
import Layout from "./components/Layout/Layout";
import About from "./pages/About/About";
import Education from "./pages/Educations/Education";
import Techstack from "./pages/Techstack/Techstack";
import Projects from "./pages/Projects/Projects";
import WorkExp from "./pages/workExp/WorkExp";
import Contact from "./pages/Contact/Contact";
import MobileNav from "./components/MobileNav/MobileNav";

function App() {
  const [theme] = useTheme();

  return (
    <>
      {/* Root div with dynamic theme */}
      <div id={theme}>
        {/* Notifications */}
        <ToastContainer />

        {/* Mobile Navigation */}
        <MobileNav />

        {/* Header / Layout */}
        <Layout />

        {/* Main content */}
        <div className="container">
          <About id="about" />
<Education id="education" />
<Techstack id="techstack" />
<Projects id="projects" />
<WorkExp id="workexp" />
<Contact id="contact" />
        </div>

        {/* Footer */}
        <div className="footer pb-1 ms-3 mt-4">
          <motion.h4
            className="text-center"
            animate={{ rotate: [0, -3, 3, -3, 3, 0], scale: [1, 1.1, 0.9, 1.05, 1] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 2 }}
          >
            Made With 😍 Aakash developer <br />&copy; 2024
          </motion.h4>
        </div>
      </div>

      {/* Scroll-to-top button */}
      <ScrollToTop
        smooth
        color="#f29f67"
        style={{ backgroundColor: "#1e1e2c", borderRadius: "80px" }}
      />
    </>
  );
}

export default App;