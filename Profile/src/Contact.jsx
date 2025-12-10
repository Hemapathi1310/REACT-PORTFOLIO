import React from 'react'
import { Link } from 'react-router-dom'
import { useState } from 'react';
import './Contact.css'
import Projects from './Projects';
import Home from './Home';

function Contact() {
  
    const [isOpen, setIsOpen] = useState(false);

  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name, ${fname}` + ` ${lname} \nEmail: ${email} \nContact: ${contact}`);
  };
  const style = {
    fontSize: '10px',
    marginLeft: '140px',
    marginTop: '10px'  
  };
  const styleLine = {
    fontSize: '13px',
    marginTop: '10px',
    marginLeft: '140px',
    
  }
  
  const styleicon={
    width: '20px',
  filter: 'invert(1)',
  opacity: '0.8',
  transition: '0.3s',
  marginBottom: '20px'
  }


  return (
    <div className='contact-container'>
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
      <section className="contact-sections">
        <div className="content" >
          <div className="text-box">
            <h1>Bringing your ideas to life.<br />Let's turn your vision into reality</h1>
            <p>Have a project in mind or just want to chat? Let's connect!</p>
          </div>
          <div className="text-box">
            <form onSubmit={handleSubmit} id='contact-form'>
              <input type="text" value={fname} onChange={(e) => setFname(e.target.value)} placeholder="Enter First name" />
              <input type="text" value={lname} onChange={(e) => setLname(e.target.value)} placeholder="Enter last name" />
              <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your Email" />
              <input type="number" value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Enter your number" />
              <button type="submit">Submit</button>
            </form>
          </div>

        </div>
      </section>
      <footer>
        <div className="footer-content">
          <div className="left resp-left">
            <p><strong>Hema Sankar</strong></p>
            <p style={styleLine}>📍 Based in India</p>
            <p style={style}>© 2025 Hema. All rights reserved.</p>
          </div>
          <div className="right">
            <p className='figma resp-figma'>Website Designed in Figma. Built with HTML & CSS.</p>
            <div className="social-icons">
              <a href="https://github.com/Hemapathi1310?tab=repositories">
                <img
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg" alt="GitHub" style={styleicon}/></a>
              <a
                href="https://www.linkedin.com/in/hema-s-14259a288?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"><img
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg" alt="LinkedIn" /></a>
              <a href="https://www.instagram.com/s_oft._.soul/"><img
                src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg" alt="Instagram" /></a>
              <a href="https://wa.me/8778492224"><img
                src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/whatsapp.svg" alt="WhatsApp" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Contact
