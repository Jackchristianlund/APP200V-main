import React from "react";
import { useNavigate } from "react-router-dom";
import './style.css';

const About = ({ token }) => { //component receives token so that user is allowed to accses the page
    const navigate = useNavigate(); //Initializes navigate

    // Handle logout
    const handleLogout = () => {
        sessionStorage.removeItem("token");
        navigate("/");
    };

    // Navigation handlers
    const handleNavigation = (path) => { //Takes a path argument and navigates to the specified page
        navigate(path);
    };

    return (
        <div className="main-content">
            <div className="buttons">
                <button onClick={() => handleNavigation('/homepage')}>
                    <i className="fas fa-home"></i>🏠 Homepage
                </button>
                <button onClick={() => handleNavigation('/Profiles')}>
                    <i className="fas fa-user"></i>👥 Profiles
                </button>
                <button onClick={() => handleNavigation('/Chat')}>
                    <i className="fas fa-comments"></i>💬 Chat
                </button>
                <button onClick={() => handleNavigation('/Activities')}>
                    <i className="fas fa-calendar-alt"></i>🎭 Activities
                </button>
                <button onClick={() => handleNavigation('/About')}>
                    <i className="fas fa-info-circle"></i>❓ About
                </button>
                <button onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt"></i>🔒 Logout
                </button>
            </div>

            <div className="content">
                <h1>About EarlyMeet</h1>
                <div className="text-section">
                    <h2>Our Mission</h2>
                    <div className="text-box">
                        <p>
                            Our mission is to facilitate social introductions and interactions for exchange students at the University of South Norway (USN). We aim to provide a platform where exchange students can connect with each other and with USN students even before their arrival.
                        </p>
                    </div>
                </div>
                <div className="text-section">
                    <h2>What We Offer</h2>
                    <div className="text-box">
                        <p>
                            EarlyMeet is designed to help exchange students integrate smoothly into the USN community. Our platform allows users to create activities and communicate without needing a USN student code, providing quick and easy access to a forum where you can connect with other students at any stage of your journey and adjustment period at USN.
                        </p>
                        <p>
                            Whether you're looking to meet fellow exchange students or local USN students, EarlyMeet makes it easy to find someone with similar interests and experiences.
                        </p>
                    </div>
                </div>
                <div className="text-section">
                    <h2>Why EarlyMeet?</h2>
                    <div className="text-box">
                        <p>
                            EarlyMeet was created by a group of students who understand the challenges of establishing oneself in a new environment, especially as an exchange student in a foreign country. Our platform aims to bridge the gap between exchange students and local students at USN, fostering meaningful connections that can extend beyond EarlyMeet to other media platforms.
                        </p>
                        <p>
                            Join EarlyMeet to start building your network and make your transition to USN smoother and more enjoyable. We are here to support you every step of the way.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
