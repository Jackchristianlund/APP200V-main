import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../client";
import './style.css';

const campuses = ["Bø", "Drammen", "Kongsberg", "Notodden", "Porsgrunn", "Rauland", "Ringerike", "Vestfold"]; //USN campus ist

const Homepage = ({ token }) => {
    const [userProfile, setUserProfile] = useState(null); //state to memorize user profile
    const [showProfileModal, setShowProfileModal] = useState(false); // state to check the user profile modal (profile square)
    const [newProfileData, setNewProfileData] = useState({ // memorize profile data
        first_name: "",
        last_name: "",
        date_of_birth: "",
        nationality: "",
        hobbies: "",
        campus: "",
        picture: ""
    });
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchUserProfile() { //fech user profile
            try {
                const { data, error } = await supabase
                    .from("Students")
                    .select("*")
                    .eq("student_id", token.user.id)
                    .single();// sql using user_id

                if (error) throw error;

                setUserProfile(data); //save the data in the user profile
            } catch (error) {
                console.error("Error fetching user profile:", error.message);
            }
        }

        if (token) { // check if the user is logged in 
            fetchUserProfile();
        }
    }, [token]);

    function handleLogout() {
        sessionStorage.removeItem("token");
        navigate("/");
    }

    function handleCreateOrEditProfile() { //function to create/update the profile
        setNewProfileData(userProfile ? { ...userProfile } : { //check if there is already the profile
            first_name: "",
            last_name: "",
            date_of_birth: "",
            nationality: "",
            hobbies: "",
            campus: "",
            picture: ""
        });
        setShowProfileModal(true); //show the modal
    }

    async function handleProfileSubmit(event) {
        event.preventDefault();

        try {
            const { data, error } = await supabase //this is to upload/insert the profile infos in the db
                .from("Students")
                .upsert({
                    student_id: token.user.id,
                    ...newProfileData
                }, { returning: "representation" });

            if (error) throw error;

            setUserProfile(data && data.length ? data[0] : null);
            setShowProfileModal(false); //close the modal
            window.location.reload(); //rweload the page
        } catch (error) {
            console.error("Error creating/updating user profile:", error.message);
        }
    }

    function handleFileChange(event) { // this is for the picture
        const file = event.target.files[0]; // get the file

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewProfileData({ ...newProfileData, picture: reader.result }); //put the profile pic in the data
            };
            reader.readAsDataURL(file); //read the file as url to store in the db as a string
        }
    }

    function handleChat() {
        navigate('/Chat');
    }

    function handleActivities() {
        navigate('/Activities');
    }

    function handleAbout() {
        navigate('/About');
    }

    function handleHomepage() {
        navigate('/homepage');
    }

    function handleprofile() {
        navigate('/profiles');
    }

    return (
        <div className="main-content">
            <div className="buttons">
                <button onClick={handleHomepage}><i className="fas fa-info-circle"></i>🏠 Homepage</button>
                <button onClick={handleprofile}><i className="fas fa-comments"></i>👥 Profiles</button>
                <button onClick={handleChat}><i className="fas fa-comments"></i>💬 Chat</button>
                <button onClick={handleActivities}><i className="fas fa-comments"></i>🎭 Activities</button>
                <button onClick={handleAbout}><i className="fas fa-info-circle"></i>❓ About</button>
                <button onClick={handleLogout}><i className="fas fa-sign-out-alt"></i>🔒 Logout</button>
            </div>

            <div className="content">
                <h1>Welcome to EarlyMeet</h1>
                <p>Choose an option from the navigation above.</p>
                <p>
                    Remember to check the activity board for new updates and activities.
                    <br />
                    You can also check out the chat to directly communicate with other exchange students.
                    <br />
                    The about page will be informative to our new users!
                    <br />
                    EarlyMeet is a website that is here to assist exchange students to integrate into USN.
                </p>
            </div>

            {userProfile ? (
                <div className="profile-container">
                    <div className="profile">
                        <div className="profile-picture">
                            <img src={userProfile.picture} alt="Profile" />
                        </div>
                        <div className="profile-details">
                            <button onClick={handleCreateOrEditProfile} className="edit-button">Edit Profile</button>
                            <h2>Your profile</h2>
                            <p>{token.user.user_metadata.full_name}</p>
                            <p>{userProfile.first_name} {userProfile.last_name}</p>
                            <p>Nationality: {userProfile.nationality}</p>
                            <p>Date of Birth: {userProfile.date_of_birth}</p>
                            <p>Campus: {userProfile.campus}</p>
                            <p>Description about you: {userProfile.hobbies}</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="create-profile">
                    <p>You haven't created a profile yet.</p>
                    <button onClick={handleCreateOrEditProfile}>Create Profile</button>
                </div>
            )}

            {showProfileModal && (
                <div className="modal">
                    <div className="modal-content">
                        <h2>{userProfile ? "Edit Profile" : "Create Profile"}</h2>
                        <form onSubmit={handleProfileSubmit}>
                            <label>
                                First Name:
                                <input
                                    type="text"
                                    value={newProfileData.first_name}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, first_name: e.target.value })}
                                />
                            </label>
                            <label>
                                Last Name:
                                <input
                                    type="text"
                                    value={newProfileData.last_name}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, last_name: e.target.value })}
                                />
                            </label>
                            <label>
                                Date of Birth:
                                <input
                                    type="date"
                                    value={newProfileData.date_of_birth}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, date_of_birth: e.target.value })}
                                />
                            </label>
                            <label>
                                Nationality:
                                <input
                                    type="text"
                                    value={newProfileData.nationality}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, nationality: e.target.value })}
                                />
                            </label>
                            <label>
                                Campus:
                                <select
                                    value={newProfileData.campus}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, campus: e.target.value })}
                                >
                                    <option value="">Select Campus</option>
                                    {campuses.map(campus => (
                                        <option key={campus} value={campus}>{campus}</option>
                                    ))}
                                </select>
                            </label>
                            <label>
                                Description about you:
                                <input
                                    type="text"
                                    value={newProfileData.hobbies}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, hobbies: e.target.value })}
                                />
                            </label>
                            <label>
                                Picture:
                                <input
                                    type="file"
                                    onChange={handleFileChange}
                                />
                            </label>
                            <button type="submit">Save Profile</button>
                        </form>
                    </div>
                </div>
            )}

            <div className="text-section">
                <div className="text-box">
                    <h3>Horten and Tønsberg Area for Students</h3>
                    <p>Bakkenteigen is a university campus for students at the University of South-Eastern Norway (USN). 
                        The campus is strategically located between Horten and Tønsberg and is known for its active student life, 
                        beautiful natural surroundings, and excellent public transportation options. 
                        The area is particularly attractive during the spring and summer months.</p>
                </div>
                <div className="text-box">
                    <h3>Horten</h3>
                    <p>Horten is a small coastal town with a relaxed atmosphere, known for its small harbors: 
                        Perfect for boating and maritime activities, Preus Museum: Norway's national museum of photography, 
                        Karljohansvern: A historic naval area and former base with museums and recreational areas, 
                        Borre Park: Known for its Viking burial mounds, Munch's Summer House: The summer residence of the famous painter Edvard Munch. 
                        Horten has its own Visit Horten website <a href="https://www.visitvestfold.com/en/Horten/Whats-On/">here</a></p>
                </div>
                <div className="text-box">
                    <h3>Tønsberg</h3>
                    <p>Tønsberg is Norway's oldest city and is rich in history, featuring historic sites such as Tønsberg Fortress and Slottsfjellet (Castle Rock). 
                        The city is also known for its vibrant nightlife and numerous bars and restaurants. Key highlights include Tønsberg Brygge (harbor), 
                        Slottsfjell Museum, Haugar Art Museum, Tønsberg Cathedral and Nøtterøy Culture House. Tønsberg has its own Visit Tønsberg website <a href="https://www.visitvestfold.com/en/tonsberg/whats-on/">here</a> </p>
                </div>
                <div className="text-box">
                    <h3>Transportation in the area</h3>
                    <p>There are several different train and bus providers in Norway, and all of them have their own apps and websites. 
                        Luckily for you the biggest public transport provider in Norway combines all of these into their app and on their website. 
                        You can both plan your route and buy tickets at the same place, wherever you are. Their website can be found <a href="https://www.vy.no/en">here. </a>.
                    PS: The ferry Horten/Moss is free for pedestrians. 
                    </p>
            </div>
            <div className="text-box">
                    <h3>Norwegian Trekking Association</h3>
                    <p>The Norwegian Trekking Association (DNT) organizes various trips, ranging from single-day hikes to multi-day tours. 
                        DNT maintains the hiking trails and cabins in the area to ensure they are in good condition for use. 
                        Their website can be found <a href="https://www.dnt.no/english">here</a>.</p>
            </div>
            <div className="text-box">
                    <h3>BUA</h3>
                    <p>A last tip is pro tip is BUA. BUA is a Norwegian initiative offering free loans for outdoor and sports equipment. 
                        With many locations across Norway, they provide access to gear for any sport you can think of. 
                        The goal is to encourage more physical activity for everyone regardless of economic background. 
                        Their website can be found <a href="https://www.bua.no/">here</a>.
                        </p>
            </div>
        </div>
    </div>
    );
};

export default Homepage;
