import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import "./Contact.css";
import { motion } from "framer-motion";
import {  BsGithub, BsLinkedin } from "react-icons/bs";

const Contact = () => {
  const [name, setname] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  // handle submit button
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!name || !email || !msg) {
        toast.error("Please provide all fields");
        return;
      }
      const res = await axios.post(
        "http://localhost:8080/api/v1/portfolio/sendEmail",
        {
          name,
          email,
          msg,
        }
      );
      if (res.data.success) {
        toast.success(res.data.message);
        setname("");
        setEmail("");
        setMsg("");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="contact" id="contact">
      <div className="card card0 border-0">
        <div className="row">
          {/* Left Side Image */}
          <div className="col-md-6 col-lg-6 col-xl-6 col-sm-12">
            <motion.div
              className="card1"
              initial={{ x: -200, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <img
                src="https://img.freepik.com/free-photo/hot-line-contact-us-call-center-search-interface_53876-124009.jpg?w=2000"
                alt="contact"
                className="image"
              />
            </motion.div>
          </div>

          {/* Right Side Form */}
          <div className="col-lg-6 col-md-6">
            <motion.div
              className="card2 d-flex card border-0 px-4 py-5"
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="row">
                <h6>
                  Contact With
                  <BsLinkedin color="blue" size={30} className="ms-2" />
                  <BsGithub color="black" size={30} className="ms-2" />
                  {/* <BsFacebook color="blue" size={30} className="ms-2" /> */}
                </h6>
              </div>

              <div className="row px-3 mb-4">
                <div className="line" />
                <small className="or text-center">OR</small>
                <div className="line" />
              </div>

              <div className="row px-3">
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your Name"
                  className="mb-3"
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                />
              </div>
              <div className="row px-3">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email Address"
                  className="mb-3"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="row px-3">
                <textarea
                  name="msg"
                  placeholder="Write your message"
                  className="mb-3"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                />
              </div>
              <div className="row px-3">
                <button className="button" onClick={handleSubmit}>
                  SEND MESSAGE
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;