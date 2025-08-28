import { useNavigate } from "react-router-dom";
import "./Sidebar.scss";
import logo from "../assets/images/logo.png";

import CustomButton from "./CustomButton";

const Sidebar = () => {
    const navigate = useNavigate();

    const handleSignOutClick = () => {
        navigate("/login");
    };

    return (
        <div className="sidebar-container">
            <img src={logo} alt="Mighty Task Manager" />
            <div className="sign-out">
                <CustomButton onClick={handleSignOutClick}>
                    Log-out
                </CustomButton>
            </div>
        </div>
    );
};

export default Sidebar;
