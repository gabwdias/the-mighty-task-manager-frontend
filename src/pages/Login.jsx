import { useNavigate } from "react-router-dom";

import "./Login.scss";
import logo from "../assets/images/logo.png";

import CustomButton from "../components/CustomButton";

const Login = () => {
    const navigate = useNavigate();

    const handleSigninClick = () => {
        navigate("/");
    };

    return (
        <div className="login-container">
            <img
                className="login-logo"
                src={logo}
                alt="The Migthy Task Manager"
            />
            <div className="button-container">
                <CustomButton onClick={handleSigninClick}>Login</CustomButton>
            </div>
        </div>
    );
};

export default Login;
