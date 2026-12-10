import React, { useState } from 'react';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {

    const [user, setUser] = useState({
        email: '',
        password: ''
    });

    const [message, setMessage] = useState('');

    const navigate = useNavigate();

    const API = 'https://mern-stack-jr5i.onrender.com';

    // Zod validation
    const userSchema = z.object({
        email: z.string().email('Invalid email'),
        password: z.string().min(8, 'Enter at least 8 characters')
    });

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setUser({
            ...user,
            [name]: value
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        // Validate user input
        const response = userSchema.safeParse(user);

        if (!response.success) {
            setMessage(response.error.issues[0].message);
            return;
        }

        try {
            // Send login request to backend
            const userData = await axios.post(
                `${API}/user/login`,
                {
                    email: response.data.email,
                    password: response.data.password
                },
                {
                    withCredentials: true
                }
            );

            console.log('Login response:', userData.data);

            setMessage('Login successful!');

            navigate('/dashboard');

        } catch (error) {

            console.error('Login error:', error);

            setMessage(
                error.response?.data?.message ||
                'Invalid credentials. Please try again.'
            );
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>

                <h2>User Login</h2>

                <label>Email:</label>

                <input
                    type="email"
                    placeholder="Enter your email"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                />

                <br /><br />

                <label>Password:</label>

                <input
                    type="password"
                    placeholder="Enter your password"
                    name="password"
                    value={user.password}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

            </form>

            <p>{message}</p>
        </div>
    );
};

export default Login;
