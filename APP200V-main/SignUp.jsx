
import React, { useState } from 'react';
import { supabase } from '../client';
import { Link } from 'react-router-dom';
import './style.css'; //Here, you import necessary modules and styles.
//useState is a React hook used to manage state in functional components.


const SignUp = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: ''
    });// here we define a state for the form, with empty initial values

    const [error, setError] = useState('');// here we define a state for the error with empty value

    function handleChange(event) {
        setFormData((prevFormData) => {
            return {
                ...prevFormData,
                [event.target.name]: event.target.value
            };
        });// here is a function to refresh the user input and put it in the constant form 
    }

    function validatePassword(password) {// this is to validate the password
        const hasUpperCase = /[A-ZÆØÅ]/.test(password); // at least one capital letter
        const hasNumber = /\d/.test(password);// at least 1 number
        const isValidLength = password.length >= 5; // at least 5 characters
        return hasUpperCase && hasNumber && isValidLength; //retrn true if all are true
    }

    async function handleSubmit(e) {// fuction to menage the submit
        e.preventDefault();

        if (!validatePassword(formData.password)) {// if the password is no good, sends error 
            setError('Password must be at least 5 characters long, and include at least one capital letter and one number.');
            return;
        }

        try {// register a new user with the form info
            const { data, error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                    }
                }
            });

            if (error) throw error;// if there is an error, this informs the user

            alert('Check your email for verification link'); //tells the user to check their email 
        } catch (error) {
            alert(error.message);// if there is an error, this informs the user
        }
    }

    return (
        <div className="container">
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit}>   
                <input
                    placeholder='NickName'
                    name='fullName'
                    onChange={handleChange}   
                    type="text"
                    value={formData.fullName}
                />
                <input
                    placeholder='Email'
                    name='email'
                    onChange={handleChange}
                    type="email"
                    value={formData.email}
                />
                <input
                    placeholder='Password'
                    name='password'
                    type='password'
                    onChange={handleChange}
                    value={formData.password}
                />
                {error && <p className="error-message">{error}</p>} {// if there is an error it will show up*/}
                <button type='submit'>
                    Submit
                </button>
            </form>
            <p className="form-message">Already have an account? <Link to='/'>Login</Link></p>
        </div>
    );
}

export default SignUp; // export the signup component
