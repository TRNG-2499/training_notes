import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

function AuthContextLogin() {
    const { login } = useAuth();
    const navigate = useNavigate(); // lets us redirect programmatically

    function handleLogin() {
        // If this was a called by a form...
        // event.preventDefault() -> form does not refresh the webpage
        // CHeck the username & password against some known credentials...
        // If matching... we login (maybe create a sessionToken...)
        // If not, how do we respond??
        

        login();
        navigate("/dashboard");
    }

    return (
        <div>
            <h1>Login</h1>
            <p>Click the button below to login</p>
            <button onClick={handleLogin}>Log In</button>
        </div>
    );
}

export default AuthContextLogin;