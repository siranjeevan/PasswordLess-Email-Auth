import { useEffect, useState } from "react";
import { isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function FinishLogin() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [promptEmail, setPromptEmail] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if the current link is a sign-in with email link
        if (isSignInWithEmailLink(auth, window.location.href)) {
            // Get the email from local storage
            let emailForSignIn = window.localStorage.getItem("emailForSignIn");

            if (!emailForSignIn) {
                // User opened the link on a different device or browser
                // Ask the user to provide their email
                setPromptEmail(true);
                setLoading(false);
            } else {
                // We have the email, proceed to sign in
                completeSignIn(emailForSignIn);
            }
        } else {
            setError("Invalid login link.");
            setLoading(false);
        }
    }, []);

    const completeSignIn = async (emailForSignIn) => {
        setLoading(true);
        try {
            await signInWithEmailLink(auth, emailForSignIn, window.location.href);
            window.localStorage.removeItem("emailForSignIn");
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            setError("Error signing in: " + err.message);
            setLoading(false);
        }
    };

    const handleEmailSubmit = (e) => {
        e.preventDefault();
        completeSignIn(email);
    };

    if (loading) {
        return <div className="container">Processing login...</div>;
    }

    if (error) {
        return (
            <div className="container">
                <h1>Login Failed</h1>
                <p className="error-message">{error}</p>
                <button onClick={() => navigate("/login")}>Back to Login</button>
            </div>
        );
    }

    if (promptEmail) {
        return (
            <div className="container">
                <h1>Finish Login</h1>
                <p>Please confirm your email address to complete the sign-in.</p>
                <form onSubmit={handleEmailSubmit} className="login-form">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                    />
                    <button type="submit">Complete Login</button>
                </form>
            </div>
        );
    }

    return null;
}
