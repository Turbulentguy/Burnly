import "./page.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

function Register() {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(true);

    return (
        <div className="register-background">
            <div className="register-container">
                <div className="register-contents">
                    <p className="register-title">
                        สมัครสมาชิก
                    </p>
                    <p className="register-subtitle">
                        ฟรี ใช้เวลาไม่ถึงหนึ่งนาที
                    </p>
                    <button className="register-with-google-button">
                        ดำเนินการต่อด้วย Google
                    </button>
                    <p className="register-option-title">
                        หรือ
                    </p>
                    <p className="register-with-email-display-name-title">
                        ชื่อที่แสดง
                    </p>
                    <input 
                        type="text" 
                        className="register-with-email-display-name-input" />
                    <p className="register-with-email-email-title">
                        อีเมล
                    </p>
                    <input 
                        type="email" 
                        className="register-with-email-email-input"
                        placeholder="name@example.com" />
                    <p className="register-with-email-password-title">
                        รหัสผ่าน (อย่างน้อย 8 ตัวอักษร)
                    </p>
                    <div className="register-with-email-password-container">
                        <input 
                            type={showPassword ? "password" : "text"} 
                            className="register-with-email-password-input" />
                        <button className="register-with-email-icon" onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <Eye /> : <EyeOff />}
                        </button>
                    </div>
                    <div className="register-with-email-agreement">
                        <input type="checkbox" required/>
                        <span>ฉันเข้าใจว่าข้อมูลน้ำหนักและสุขภาพของฉันจะถูกเก็บเป็นความลับ และลบได้ทุกเมื่อ</span>
                    </div>
                    <button className="register-with-email-button">
                        สมัครสมาชิก
                    </button>
                    <p className="register-page-login-title">
                        มีบัญชีอยู่แล้ว?
                        <button 
                            className="register-page-login-button"
                            onClick={() => navigate("/login")}>
                            เข้าสู่ระบบ
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Register;