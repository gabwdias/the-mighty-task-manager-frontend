import "./Sidebar.scss";
import logo from "../assets/images/logo.png";

import CustomButton from "./CustomButton";

const Sidebar = () => {
    return (
        <div className="sidebar-container">
            <img src="{logo}" alt="Mighty Task Manager" />
            <div className="sign-out">
                <CustomButton>Log-out</CustomButton>
            </div>
        </div>
    );
};

export default Sidebar;
