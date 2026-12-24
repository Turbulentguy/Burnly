import { useNavigate } from "react-router-dom";
import "../layout/page.css";

type NavBarProps = {
    variant: "profile" | "app"
};

function NavBar({ variant }: NavBarProps) {
    const navigate = useNavigate();

    if (variant === "profile") {
        return (
            <div className="profile-nav-bar-container">
                <p className="profile-nav-bar-brand-name">
                    Burnly
                </p>
                <button 
                    className="profile-nav-bar-log-out"
                    onClick={() => navigate("/login")}
                >
                    <u>ออกจากระบบ</u>
                </button>
            </div>
        )
    }
}

export { NavBar };