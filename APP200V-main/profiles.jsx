import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../client";
import './style.css'; 

const Profiles = ({ token }) => {// this allow the file to get the component token from another page (props)
    const [studentProfiles, setStudentProfiles] = useState([]); // define a state to memorize the students profiles
    const navigate = useNavigate();//here we declare navigate to navigate to the different pages

    useEffect(() => {// this is to fech students profile when the component is getting built
        async function fetchProfiles() {// async function to fech the profiles
            try {
                const { data, error } = await supabase
                    .from("Students")
                    .select("*"); //sql function to get every student profile

                if (error) throw error;

                
                const filteredProfiles = data.filter(profile => profile.student_id !== token.user.id);
                setStudentProfiles(filteredProfiles);// here is to filter out the user profile 
            } catch (error) {
                console.error("Error fetching student profiles:", error.message);
            }
        }

        fetchProfiles();
    }, [token.user.id]);// the function depend on the user id token

    function handleLogout() {
        sessionStorage.removeItem("token");
        navigate("/");
    }// to remove the token in case of logout

    function handleChat() { navigate('/Chat'); }
    function handleActivities() { navigate('/Activities'); }
    function handleAbout() { navigate('/About'); }
    function handleHomepage() { navigate('/homepage'); }
    function handleProfiles() { navigate('/Profiles'); } // to navigate to different pages

    return (
        <div className="main-content">
            <div className="content">
                <h1>Students profile page</h1>
            </div>

            <div className="buttons">
                <button onClick={handleHomepage}><i className="fas fa-info-circle"></i>🏠 Homepage</button>
                <button onClick={handleProfiles}><i className="fas fa-comments"></i>👥 Profiles</button>
                <button onClick={handleChat}><i className="fas fa-comments"></i>💬 Chat</button>
                <button onClick={handleActivities}><i className="fas fa-comments"></i>🎭 Activities</button>
                <button onClick={handleAbout}><i className="fas fa-info-circle"></i>❓ About</button>
                <button onClick={handleLogout}><i className="fas fa-sign-out-alt"></i>🔒 Logout</button>
            </div>

            <div className="profiles-grid">
                {studentProfiles.map(profile => ( //we map the profies in order to create a "card" for every student
                    <div key={profile.student_id} className="profile-card">
                        <div className="profile-picture">
                            <img src={profile.picture} alt="Profile" />
                        </div>
                        <div className="profile-details">
                            <h2>{profile.first_name} {profile.last_name}</h2>
                            <p>Nationality: {profile.nationality}</p>
                            <p>Date of Birth: {profile.date_of_birth}</p>
                            <p>Campus: {profile.campus}</p>
                            <p>About Me: {profile.hobbies}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Profiles;// export
