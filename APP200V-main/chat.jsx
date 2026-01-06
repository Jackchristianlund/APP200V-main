import React, { useState, useEffect } from "react"; //Essential React imports for creating components and managing state and side effects. useState and useEffect is a hook
import { supabase } from "../client"; //Importing a pre-configured Supabase client for database interactions
import { useNavigate } from "react-router-dom"; //A hook from React Router for navigation.
import './style.css'; //Importing CSS for styling the component.

const Chat = ({ token }) => { //Chat: Functional component definition. It accepts token as a prop, which contains user information.
    const [students, setStudents] = useState([]); //memorise students, const is a consant reference to a variable, useState intializes the array with no values
    const [searchQuery, setSearchQuery] = useState(""); // memorise the search query
    const [selectedUser, setSelectedUser] = useState(null); //memorise the selected user
    const [messages, setMessages] = useState([]); //memorise messages
    const [newMessage, setNewMessage] = useState(""); //memorise new messages
    const navigate = useNavigate();

    useEffect(() => { //it runs when the componet mounts (runs for the first time), and can run again if the user ID changes (but dosent do that here)
        async function fetchStudents() { //fech every student excep yourself, async means it waits for asynchronus operations
            try {
                let { data: students, error } = await supabase //await: Pauses the function execution until the query resolves.
                    .from("Students") //supabase.from("Students"): Specifies the "Students" table in the Supabase database.
                    .select("*"); //.select("*"): Selects all columns from the "Students" table.
                if (error) {
                    console.error("Error fetching students:", error.message); //If there is an error during the fetch, it logs the error message to the console.
                } else {
                    const filteredStudents = students.filter(student => student.student_id !== token.user.id); //Filtering: Removes the current user from the list of students.
                    setStudents(filteredStudents); // Updates the students state with the filtered list
                }
            } catch (error) {
                console.error("Error fetching students:", error.message); //Handles any errors that occur during the try block, such as network issues, and logs the error message.
            }
        }

        fetchStudents(); //call the function
    }, [token.user.id]);

    useEffect(() => { // effect to get the messages every time user change
        let interval; //Declares a variable to store the interval ID for clearing it later.
        if (selectedUser) { //Ensures messages are fetched only if a user is selected.
            async function fetchMessages() { //Declared as an async function to handle asynchronous operations.
                try {
                    const { data: messages, error } = await supabase //sql to select the messages, await pauses the function execution until the query resolves.
                        .from("Messages") // Specifies the "Messages" table in the Supabase databas
                        .select("*") //Selects all columns from the "Messages" table.
                        .or(`and(sender_id.eq.${token.user.id},receiver_id.eq.${selectedUser.student_id}),and(sender_id.eq.${selectedUser.student_id},receiver_id.eq.${token.user.id})`) //Filters messages where the sender is the current user and the receiver is the selected user, or vice versa.
                        .order("timestamp", { ascending: true }); //Orders messages by the timestamp in ascending order.
                    if (error) {
                        console.error("Error fetching messages:", error.message); //Logs any errors that occur during the fetch to the console.
                    } else {
                        setMessages(messages); //Updates the messages state with the fetched messages.
                        scrollToBottom(); //Scrolls the message container to the bottom.
                    }
                } catch (error) {
                    console.error("Error fetching messages:", error.message);
                }
            }

            fetchMessages(); //Calls fetchMessages immediately to fetch messages as soon as the user is selected
            interval = setInterval(fetchMessages, 5000);// fech messages every 5 sec
        }

        return () => clearInterval(interval); //Clears the interval when the effect is cleaned up, which happens when selectedUser or token.user.id changes, or when the component unmounts
    }, [selectedUser, token.user.id]); //The effect runs whenever selectedUser or token.user.id changes.

    async function handleSendMessage() { //func 4 new messages
        if (newMessage.trim() === "") return; //Removes any leading or trailing whitespace from newMessage. If the newMessage is empty after trimming, the function returns early, preventing the sending of empty messages.

        try {
            const { data, error } = await supabase //Pauses the function execution until the query resolves.
                .from("Messages") //Specifies the "Messages" table in the Supabase database.
                .insert([ //Inserts a new message record
                    {
                        sender_id: token.user.id, //ID of the current user
                        receiver_id: selectedUser.student_id, //ID of the selected user
                        message_text: newMessage, //The content of the new message
                    },
                ])
                .select("*"); //Selects all columns from the inserted message/messages
            if (error) {
                console.error("Error sending message:", error.message); //If there is an error during the insertion, it logs the error message to the console.
            } else {
                setMessages([...messages, data[0]]); // Updates the messages state by adding the newly inserted message (data[0]) to the existing messages.
                setNewMessage(""); //Clears the newMessage input field.
                scrollToBottom(); //Scrolls the message container to the bottom to show the latest message.
            }
        } catch (error) {
            console.error("Error sending message:", error.message); //Handles any errors that occur during the try block, such as network issues, and logs the error message.
        }
    }

    function handleSelectUser(student) {// decalears a function to select  new user to text
        setSelectedUser(student); //Updates the state variable selectedUser with the student object passed to the function. This indicates that the student is the new user the current user will chat with.
        setMessages([]); //Resets the messages state to an empty array. This clears the current chat messages in preparation for loading messages from the newly selected user.
    }

    function handleLogout() { //Declares a function named handleLogout.
        sessionStorage.removeItem("token"); //Removes the token item from the session storage. This logs the user out by deleting their authentication token
        navigate("/"); //Uses the navigate function from react-router-dom to redirect the user to the root path, which is the login page.
    }

    function handleChat() { navigate('/Chat'); } //Functions for navigating to different pages on the website.
    function handleActivities() { navigate('/Activities'); }
    function handleAbout() { navigate('/About'); }
    function handleHomepage() { navigate('/homepage'); }
    function handleProfiles() { navigate('/Profiles'); }

    function scrollToBottom() { //func to scroll the messages to the bottom
        const messagesContainer = document.querySelector('.messages'); // Selects the first DOM element with the class name messages
        if (messagesContainer) { // Checks if the messagesContainer element exists.
            messagesContainer.scrollTop = messagesContainer.scrollHeight; // Sets the vertical scroll position of the messagesContainer and represents the total height of the content inside the messagesContainer, including the content not visible on the screen due to overflow. By setting scrollTop to scrollHeight, the container is scrolled to the very bottom.
        }
    }

    useEffect(() => { //The useEffect hook is used to perform side effects in function components, here it is a function to scroll to the bottom every time the messages array updates 
        if (messages.length > 0) { //This check ensures that the scrollToBottom function is called only if there are messages in the messages array.
            scrollToBottom();
        }
    }, [messages]);

    const filteredStudents = students.filter(student => //filter the user based to the search bar
        student.first_name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        student.last_name.toLowerCase().includes(searchQuery.toLowerCase()) //Checks if either the first name or the last name matches the string in the search query, if yes, the student is included in the filteredStudents array.
    );

    return ( // component that implements a chat interface
        <div className="main-content chat-container"> 
                            <h1>Chat</h1> 
            <div className="content"> 
                <h1></h1>
            </div>
            <div className="buttons"> 
                <button onClick={handleHomepage}>🏠 Homepage</button>
                <button onClick={handleProfiles}>👥 Profiles</button>
                <button onClick={handleChat}>💬 Chat</button>
                <button onClick={handleActivities}>🎭 Activities</button>
                <button onClick={handleAbout}>❓ About</button>
                <button onClick={handleLogout}>🔒 Logout</button>
            </div>

            <div className="chat-content">
                <div className="students-list">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search students..."
                        className="search-bar"
                    />
                    <div className="scrollbox">
                        <ul>
                            {filteredStudents.map((student) => (
                                <li key={student.student_id} onClick={() => handleSelectUser(student)}>
                                    {student.first_name} {student.last_name}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {selectedUser && ( //The chat box is rendered only if selectedUser is not null.
                    <div className="chat-box"> 
                        <h2>Chat with {selectedUser.first_name} {selectedUser.last_name}</h2>
                        <div className="messages">
                            {messages.map((msg) => (
                                <div
                                    key={msg.message_id}
                                    className={`message ${msg.sender_id === token.user.id ? "sent" : "received"}`}
                                >
                                    {msg.message_text}
                                </div>
                            ))}
                        </div>
                        <div className="new-message">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Type a message..."
                            />
                            <button onClick={handleSendMessage}>Send</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Chat;