import { useNavigate } from "react-router-dom";
import { useState } from "react";

import "./Login.scss";
import logo from "../assets/images/logo.png";

import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInputs";

const Login = () => {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const onChange = () => {};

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

            <div className="login-card">
                <div className="inputs-container">
                    <CustomInput label={"Email"} value={userName} />
                    <CustomInput label={"Password"} value={password} />
                </div>

                <div className="button-container">
                    <CustomButton onClick={handleSigninClick}>
                        Login
                    </CustomButton>
                </div>
            </div>
        </div>
    );
};

export default Login;
