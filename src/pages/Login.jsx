import { useNavigate } from "react-router-dom";

import "./Login.scss";
import logo from "../assets/images/logo.png";

import CustomButton from "../components/CustomButton";
import CustomInput from "../components/CustomInputs";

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

            <div className="login-card">
                <div className="inputs-container">
                    <CustomInput label={"Email"} value={""} />
                    <CustomInput label={"Password"} value={""} />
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
