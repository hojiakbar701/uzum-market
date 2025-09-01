import React, { useState } from 'react';
import { auth } from '../firebase';
import './Signup.css'
import { useNavigate } from 'react-router-dom';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup
} from 'firebase/auth';

function Signup() {
    const navigate = useNavigate();
    const [error, setError] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState(true);

    const handleSubmit = (e) => {
        e.preventDefault();

        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                // Signed in 
                const user = userCredential.user;
                navigate("/")
                // ...
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
            });

    }

    return (
        <div className='login'>
            <form onSubmit={handleSubmit}>
                <input type='email' placeholder='Enter your email' onChange={(e) => setEmail(e.target.value)} />
                <input type='password' placeholder='Enter your password' onChange={(e) => setPassword(e.target.value)} />
                <button type='submit'>Sign in</button>
                {error && <span>invailid password</span>}
            </form>
        </div>
    )
}

export default Signup;