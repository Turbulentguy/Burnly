import "../profile/page.css";
import { ProfileForm } from "../../../components/profile/ProfileForm.tsx";
import { NavBar } from "../../../components/layout/Navbar.tsx";

function Profile() {

    return (
        <div className="profile-page-container">
            <NavBar variant="profile"/>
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