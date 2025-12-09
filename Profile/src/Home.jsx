import React, { useState } from "react";
import "./Home.css";
import { Link, useNavigate } from "react-router-dom";
import hema from "./assets/hema.png";
import resume from "./assets/resume.pdf";

function Home() {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const btnclick = () => {
        navigate("/contact");
    };

    function downloadcv() {
        const link = document.createElement("a");
        link.href = resume;
        link.download = "resume.pdf";
        link.click();
    }

    return (
        <>
            <div className="home-container">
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

                <div className="home-content">
                    <img src={hema} alt="hema" className="img" />

                    <h1>
                        Hey, I'm <span className="purple">Hema✨</span><br />
                        A <span className="purple">Software Developer</span>
                    </h1>

                    <p className="intro-text">
                        A <b>frontend developer</b> with solid foundations in <b>design</b>. <br />
                        Passionate about crafting seamless user experiences — thriving at the intersection <br />
                        of creativity and functionality.
                    </p>

                    <button onClick={btnclick} className="btn-primary">Contact Me</button>
                    <button className="btn-outline" onClick={downloadcv}>Download CV</button>

                    <div className="social-icons">
                        <a href="https://github.com/Hemapathi1310?tab=repositories">
                            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg" alt="GitHub" />
                        </a>
                        <a href="https://www.linkedin.com/in/hema-s-14259a288">
                            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg" alt="LinkedIn" />
                        </a>
                        <a href="https://www.instagram.com/s_oft._.soul/">
                            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg" alt="Instagram" />
                        </a>
                        <a href="https://wa.me/8778492224">
                            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/whatsapp.svg" alt="WhatsApp" />
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;
