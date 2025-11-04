import React, { useState } from 'react';

// Component handles both Login and Sign Up views and logic
const LoginForm = ({ onLogin, onSignup }) => { 
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoginView, setIsLoginView] = useState(true); // State to toggle between views

    // 🛑 FIX: Define handleSubmit as async 🛑 (Already correct in your prompt)
    const handleSubmit = async (e) => { 
        e.preventDefault();
        
        try {
            if (isLoginView) {
                await onLogin(username, password); 
            } else {
                await onSignup(username, password);
            }
        } catch (error) {
            console.error("Form submission error:", error);
        }
    };
    
    const toggleView = () => {
        setIsLoginView(!isLoginView);
        setUsername('');
        setPassword('');
    };

    const titleText = isLoginView ? 'Welcome Back' : 'Create Account';
    const subtitleText = isLoginView ? 'Sign in to access your secure dashboard.' : 'Register to begin scheduling appointments.';
    const buttonText = isLoginView ? 'Secure Sign In' : 'Register Now';

    return (
        <>
            {/* The structural component logic */}
            <div className="auth-wrapper">
                <form 
                    onSubmit={handleSubmit}
                    className="auth-card"
                >
                    {/* Header Section */}
                    <h2 className="card-title">
                        🏥 {titleText}
                    </h2>
                    <p className="card-subtitle">
                        {subtitleText}
                    </p>
                    
                    {/* Username Input */}
                    <div className="input-group">
                        <label htmlFor="username" className="input-label">
                            Username
                        </label>
                        <input 
                            id="username"
                            type="text" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            placeholder={isLoginView ? "Enter professional ID" : "Choose username"}
                            required
                            autoComplete="username"
                            className="input-field"
                        />
                    </div>
                    
                    {/* Password Input */}
                    <div className="input-group">
                        <label htmlFor="password" className="input-label">
                            Password
                        </label>
                        <input 
                            id="password"
                            type="password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            placeholder={isLoginView ? "••••••••" : "Minimum 6 characters"}
                            required
                            minLength={6}
                            autoComplete={isLoginView ? "current-password" : "new-password"}
                            className="input-field"
                        />
                    </div>
                    
                    {/* Submit Button */}
                    <button 
                        type="submit" 
                        className="primary-button"
                    >
                        {buttonText}
                    </button>
                    
                    {/* Toggle Link */}
                    <p className="toggle-auth">
                        {isLoginView ? "Need an account?" : "Have an account?"}
                        <span 
                            onClick={toggleView} 
                            className="toggle-link"
                        >
                            {isLoginView ? ' Register' : ' Sign In'}
                        </span>
                    </p>
                </form>
            </div>
            
            {/* 🎨 SELF-CONTAINED PROFESSIONAL CSS (for index.css) 🎨 */}
            <style>
                {`
                    /* Colors: Primary Blue (#007AFF), Accent Green (#34C759), Neutral Light Gray (#F9F9F9) */
                    
                    /* 1. LAYOUT & CONTAINER */
                    .auth-wrapper {
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        min-height: 100vh;
                        padding: 20px;
                        background-color: #F7F9FC; 
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    }

                    /* 2. CARD STYLING */
                    .auth-card {
                        background-color: #FFFFFF;
                        padding: 40px 35px;
                        border-radius: 12px;
                        text-align: center;
                        width: 100%;
                        max-width: 400px;
                        /* Clean, modern shadow */
                        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1); 
                        transition: all 0.3s ease;
                    }
                    
                    .auth-card:hover {
                         box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
                    }

                    .card-title {
                        font-size: 1.8rem;
                        font-weight: 700;
                        color: #007AFF; /* Primary Blue */
                        margin-bottom: 5px;
                    }

                    .card-subtitle {
                        color: #6B7280;
                        margin-bottom: 30px;
                        font-size: 0.95rem;
                    }

                    /* 3. INPUT & LABEL */
                    .input-group {
                        margin-bottom: 20px;
                        text-align: left;
                    }

                    .input-label {
                        display: block;
                        font-size: 0.85rem;
                        font-weight: 600;
                        color: #4B5563;
                        margin-bottom: 6px;
                    }

                    .input-field {
                        width: 100%;
                        padding: 12px 14px;
                        border: 1px solid #D1D5DB;
                        border-radius: 8px;
                        font-size: 1rem;
                        transition: border-color 0.2s, box-shadow 0.2s;
                        box-sizing: border-box;
                    }

                    .input-field:focus {
                        border-color: #007AFF;
                        box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.1);
                        outline: none;
                    }

                    /* 4. BUTTON STYLING */
                    .primary-button {
                        width: 100%;
                        padding: 14px;
                        margin-top: 20px;
                        background-color: #34C759; /* Accent Green for action */
                        color: white;
                        border: none;
                        border-radius: 8px;
                        font-size: 1.05rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: background-color 0.2s ease, transform 0.1s;
                        box-shadow: 0 4px 10px rgba(52, 199, 89, 0.4);
                    }

                    .primary-button:hover {
                        background-color: #2CAE4D; 
                        transform: translateY(-1px);
                    }
                    
                    .primary-button:active {
                        transform: translateY(0);
                    }

                    /* 5. TOGGLE LINK */
                    .toggle-auth {
                        text-align: center;
                        margin-top: 30px;
                        font-size: 0.9rem;
                        color: #6B7280;
                    }

                    .toggle-link {
                        color: #007AFF; /* Primary Blue link */
                        font-weight: 600;
                        cursor: pointer;
                        text-decoration: none;
                        transition: color 0.2s;
                        margin-left: 5px;
                    }

                    .toggle-link:hover {
                        text-decoration: underline;
                    }
                `}
            </style>
        </>
    );
};

export default LoginForm;