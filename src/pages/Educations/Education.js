import React from "react";
import { MdSchool } from "react-icons/md";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import { motion } from "framer-motion"; // ✅ Add this
import "./Education.css";

const Education = () => {
  return (
    <div className="education" id="education">
      <h2 className="col-12 mt-3 mb-1 text-center text-uppercase">
        Education Details
      </h2>
      <hr />
      <VerticalTimeline>
        <VerticalTimelineElement
          contentStyle={{ background: "white", color: "black" }}
          date="2017 - 2020"
          iconStyle={{ background: "#138781", color: "#fff" }}
          icon={<MdSchool />}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3>BCA</h3>
            <h4>Chaudry Charan Sing University</h4>
          </motion.div>
        </VerticalTimelineElement>
      </VerticalTimeline>
    </div>
  );
};

export default Education;