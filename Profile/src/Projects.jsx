import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Projects.css";
import E from "./assets/E.png";
import INSTA from "./assets/INSTA.png";
import LOGIN from "./assets/LOGIN.png";
import PORT from "./assets/PORT.png";
import weather from "./assets/weather.png";
import calci from "./assets/calci.png";
import shop from "./assets/shop.png";
import concession from "./assets/concession.png";
const items = [
  { id: 1, category: "HTML&CSS", title: "E-Commerce", img: E, description: "An E-commerce website template built using HTML and CSS.", link: "https://69328be0d0d34ee7c3bf64ea--resonant-tapioca-526940.netlify.app/", github: "https://github.com/Hemapathi1310?tab=repositories" },
  { id: 2, category: "HTML&CSS", title: "Insta-Clone", img: INSTA, description: "A clone of Instagram's user interface using HTML,CSS and Bootstrap.", link: "https://6932bca3b50cdec7e5927ad4--preeminent-kangaroo-17396c.netlify.app/", github: "https://github.com/Hemapathi1310?tab=repositories" },
  { id: 3, category: "HTML&CSS", title: "Login-Form", img: LOGIN, description: "A responsive login form design using HTML ,CSS and JavaScript.", link: "https://6932baa34868fee6f9489f08--luxury-shortbread-ac6dad.netlify.app/", github: "https://github.com/Hemapathi1310?tab=repositories" },
  { id: 4, category: "HTML&CSS", title: "Portfolio", img: PORT, description: "A personal portfolio website to showcase projects and skills.", link: "https://69328c9df37c45d51844d540--comforting-kangaroo-58eb1a.netlify.app/", github: "https://github.com/Hemapathi1310?tab=repositories" },
  { id: 5, category: "JAVASCRIPT", title: "Weather-App", img: weather, description: "A weather application that fetches real-time weather data using JavaScript and APIs.", link: "https://6933d5acc211bbc0f40ebb46--keen-nougat-47bee4.netlify.app/", github: "https://github.com/Hemapathi1310?tab=repositories" },
  { id: 6, category: "JAVASCRIPT", title: "Calculator", img: calci, description: "A simple calculator application built with JavaScript for basic arithmetic operations.", link: "https://6932ba44f37c4585e944d674--legendary-torrone-4a0ef1.netlify.app/", github: "https://github.com/Hemapathi1310?tab=repositories" },
  { id: 7, category: "PYTHON", title: "Shopping-Card", img: shop, description: "A shopping cart system implemented using Python for managing products and orders.", link: "https://693307cc680ce1007aafb2fb--unrivaled-taiyaki-017bf8.netlify.app/", github: "https://github.com/Hemapathi1310?tab=repositories" },
  { id: 8, category: "PYTHON", title: "Cocession-stand", img: concession, description: "A concession stand management system developed in Python for tracking sales and inventory.", link: "https://6933d9843ed019d4f4b599d7--stellar-churros-5c8551.netlify.app/", github: "https://github.com/Hemapathi1310?tab=repositories" }];
const categories = ["ALL", "HTML&CSS", "JAVASCRIPT", "PYTHON"];

function Projects() {

  const [isOpen, setIsOpen] = useState(false);

  const [active, setActive] = useState("ALL");
  const filteredItems = active === "ALL" ? items : items.filter((item) => item.category === active);
  const style = { width: '100%', marginbottom: '80px', }
  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo">💻 <span>Hema.dev</span></div>
        <div
          className={`hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <div className={`nav-item ${isOpen ? "open" : ""}`}>
          <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/projects" className="nav-link" onClick={() => setIsOpen(false)}>Projects</Link>
          <Link to="/contact" className="nav-link" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      </nav>
      <div className="menu">
        {categories.map((cat) => (<button key={cat} className={active === cat ? "active" : ""} onClick={() => setActive(cat)} > {cat} </button>))} </div>
      <div className="gallery"> {filteredItems.map((item) => (<div className="card" key={item.id}> <img src={item.img} alt={item.title || item.category} /> {item.title && (<div className="text">
        <h4>{item.title}</h4>
        <h6>{item.description}</h6>
        <a href={item.link} className="flex items-center gap-2 text-blue-400 hover:underline">🌐Live Demo</a>
        <a href={item.github} className="flex items-center gap-2 text-blue-400 hover:underline"> 💻 GitHub </a>
      </div>)}
      </div>))}
      </div>
    </div>);
} export default Projects;


