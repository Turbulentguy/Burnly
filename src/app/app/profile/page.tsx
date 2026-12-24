import "../profile/page.css";
import { useNavigate } from "react-router";
import { ProfileForm } from "../../../components/profile/ProfileForm";

function Profile() {
    const navigate = useNavigate();

    return (
        <div className="profile-page-container">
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
            <div className="profile-settings-container">
                <div className="profile-settings-header">
                    <p className="profile-settings-header-title">
                        i
                        <span>ขั้นตอนสุดท้ายก่อนเริ่มใช้งาน ระบบใช้ข้อมูลนี้คำนวณ BMR และ TDEE ให้คุณ กรอกครั้งเดียว 
                            <br />แก้ภายหลังได้ที่เมนูโปรไฟล์
                        </span>
                    </p>
                </div>
                <ProfileForm />
            </div>
        </div>
    )
}

export default Profile;