// Importing necessary tools from React
import React, { useState } from 'react'; // useState lets us use state in a function component
import { supabase } from '../client'; // Importing supabase to handle login
import { Link, useNavigate } from 'react-router-dom'; // Importing Link for navigation and useNavigate for redirecting
import './style.css'; // Importing CSS file for styling

// Defining the Login component, which takes setToken as a prop
const Login = ({ setToken }) => {
    // Initializing navigate function to redirect users after login
    let navigate = useNavigate();

    // Creating formData state to store email and password
    const [formData, setFormData] = useState({
        email: '', // Initial email value is empty
        password: '' // Initial password value is empty
    });

    // Logging formData to the console for debugging
    console.log(formData);

    // Function to handle input changes
    function handleChange(event) {
        // Updating formData with new input values
        setFormData((prevFormData) => {
            return {
                ...prevFormData, // Keeping previous formData
                [event.target.name]: event.target.value // Updating the specific input field
            };
        });
    }

    // Function to handle form submission
    async function handleSubmit(e) {
        e.preventDefault(); // Preventing the default form submission
        try {
            // Trying to sign in with email and password using supabase
            const { data, error } = await supabase.auth.signInWithPassword({
                email: formData.email, // Using email from formData
                password: formData.password, // Using password from formData
            });
            if (error) throw error; // Throwing error if there's an issue with authentication
            console.log(data); // Logging the response data
            setToken(data); // Setting the token using setToken prop
            navigate('/Homepage'); // Redirecting to homepage after successful login
        } catch (error) {
            alert("Login Failed!"); // Showing an alert if login fails
        }
    }

    // Returning the JSX for the Login component
    return (
        <div className="login-container">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange} // Updating formData when input changes
                    />
                </div>
                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange} // Updating formData when input changes
                    />
                </div>
                <button type="submit">Login</button>
            </form>
            <p>
                Don't have an account? <Link to="/signup">Sign Up</Link>
            </p>
        </div>
    );
};

// Exporting the Login component so it can be used in other parts of the app
export default Login;
