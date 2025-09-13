import React from "react";
import { motion } from "framer-motion"; 
import "./Techstack.css";
import { TechstackList } from "../../utils/TechstackList";

const Techstack = () => {
  return (
    <div className="container techstack" id="techstack">
      {/* 🌟 Section Title */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}   // 👈 trigger when in viewport
        viewport={{ once: false, amount: 0.3 }} // 👈 30% visible hone par chale
        transition={{ type: "spring", stiffness: 150, damping: 10, duration: 0.6 }}
        className="text-center"
      >
        <h2 className="col-12 mt-3 mb-1 text-uppercase">Technologies Stack</h2>
        <hr />
        <p className="pb-3">
          👉 Including programming languages, frameworks, databases, front-end
          & back-end tools, and APIs
        </p>
      </motion.div>

      {/* 🌟 Techstack cards */}
      <div className="row">
        {TechstackList.map((tech, index) => (
          <motion.div
            key={tech._id}
            className="col-md-3"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}   // 👈 scroll ke time animate hoga
            viewport={{ once: false, amount: 0.2 }} // 👈 20% visible hote hi chalega
            transition={{ 
              delay: index * 0.1, 
              duration: 0.6, 
              type: "spring", 
              stiffness: 120 
            }}
          >
            <div className="card m-2">
              <div className="card-content">
                <div className="card-body">
                  <div className="media d-flex justify-content-center">
                    <div className="align-self-center">
                      {/* Render the tech icon */}
                      <tech.icon className="tech-icon" />
                    </div>
                    <div className="media-body text-center mt-2">
                      <h5>{tech.name}</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Techstack;