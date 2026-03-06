import React, { useEffect, useState } from 'react';
import { auth } from '../Firebase/Auth';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // This listens for the user session
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
            } else {
                navigate('/'); // If no user, send back to login
            }
        });
        return () => unsubscribe();
    }, [navigate]);

    const handleLogout = async () => {
        await signOut(auth);
        navigate('/');
    };

    return (
        <div style={{ padding: '50px', textAlign: 'center' }}>
            <h1>Welcome Home!</h1>
            {user ? (
                <div>
                    {/* Display user name if available, otherwise email */}
                    <h3>Hello, {user.displayName || user.email}</h3>
                    <p>Your Email: {user.email}</p>
                    {user.photoURL && <img src={user.photoURL} alt="profile" style={{ borderRadius: '50%' }} />}
                    <br /><br />
                    <button onClick={handleLogout} style={logoutStyle}>Logout</button>
                </div>
            ) : (
                <p>Loading user data...</p>
            )}
        </div>
    );
};

const logoutStyle = {
    padding: '10px 20px',
    backgroundColor: '#ff4444',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
};

export default Home;