import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate("/login");
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    return (
        <div className="container">
            <h1>Dashboard</h1>
            <div className="card">
                <h2>Welcome!</h2>
                <p>You are logged in as:</p>
                <p className="user-email">{currentUser?.email}</p>
                <button onClick={handleLogout} className="logout-btn">
                    Log Out
                </button>
            </div>
        </div>
    );
}
