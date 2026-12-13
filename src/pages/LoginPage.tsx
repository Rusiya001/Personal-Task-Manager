import {useState} from "react";
import type {SubmitEvent} from "react";
import {useNavigate} from "react-router-dom";
import {useAuthStore} from "../store/useAuthStore";

const demo_email = "demo@example.com";
const demo_password = "demo123";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const login = useAuthStore((state) => state.login);
    const navigate = useNavigate();
    const logout = useAuthStore((state) => state.logout);

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if(email.trim() !== demo_email || password.trim() !== demo_password) {
            setError("Invalid email or password.");
            return;
        }

        setError("");
        login();
        navigate("/tasks", {replace: true});
    }

    function handleLogout() {
        logout();
        setEmail("");
        setPassword("");
        setError("");
        navigate("/login", {replace: true});
    }

    return(
        <section>
            <h1>Login</h1>
            <p>Use the demo credential provided below.</p>

            <form className="task-form" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" value={email} onChange={(event)=>setEmail(event.target.value)} required />              
                </div>
                <div className="form-field">
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" value={password} onChange={(event)=>setPassword(event.target.value)} required />
                </div>

                {error && <p className="field-error" role="alert">{error}</p>}

                <button type="submit" className="button">Log in</button>

            </form>
            <p>Demo email: {demo_email}</p>
            <p>Demo password: {demo_password}</p>

            <div className="logout-prompt">
                <p>Already signed in?</p>
                <button type="button" className="button-logout" onClick={handleLogout}>
                    Log out
                </button>
            </div>

        </section>
    );
}
export default LoginPage;