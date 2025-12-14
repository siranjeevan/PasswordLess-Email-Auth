import { useState } from "react";
import { sendSignInLinkToEmail } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setMessage("");

        const actionCodeSettings = {
            // URL you want to redirect back to. The domain (including port for testing)
            // must be in the Authorized Domains list in the Firebase Console.
            url: window.location.origin + "/finish-login",
            handleCodeInApp: true,
        };

        console.log("Attempting to send email to:", email);
        console.log("ActionCodeSettings:", actionCodeSettings);

        try {
            await sendSignInLinkToEmail(auth, email, actionCodeSettings);
            window.localStorage.setItem("emailForSignIn", email);
            setMessage("Login link sent to your email! (Check your spam folder too)");
            console.log("Email sent successfully according to Firebase SDK.");
        } catch (err) {
            console.error("Firebase Auth Error:", err);
            setError("Failed to send login link: " + err.message);
        }

        setLoading(false);
    };

    return (
        <div className="container">
            <h1>Login</h1>
            <form onSubmit={handleLogin} className="login-form">
                <label htmlFor="email">Email Address</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Send Login Link"}
                </button>
            </form>
            {message && <div className="success-message">{message}</div>}
            {error && <div className="error-message">{error}</div>}

            <div style={{ marginTop: '2rem', fontSize: '0.8rem', color: '#666' }}>
                <p><strong>Troubleshooting:</strong></p>
                <p>If you don't receive the email:</p>
                <ol style={{ textAlign: 'left', display: 'inline-block' }}>
                    <li>Check your Spam/Junk folder.</li>
                    <li>Ensure <strong>Email link (passwordless sign-in)</strong> is enabled in Firebase Console.</li>
                    <li>Verify <strong>Authorized Domains</strong> includes <code>{window.location.hostname}</code>.</li>
                </ol>
            </div>
        </div>
    );
}
