import { useState } from "react";
import "./page.css";
import { useNavigate } from "react-router-dom";
import { RegisterForm } from "../../../components/auth/RegisterForm.tsx";

function Register() {
    const navigate = useNavigate();
    const [isRegisterGoogle, setIsRegisterGoogle] = useState(false);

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
                    <button 
                        className="register-with-google-button"
                        onClick={() => setIsRegisterGoogle(true)}
                        disabled={isRegisterGoogle}
                    >
                    {
                        isRegisterGoogle ? (
                            <>
                                <span className="register-with-google-spinner"></span>
                                กำลังเชื่อมต่อกับ Google...
                            </>
                        ) : (
                            "ดำเนินการต่อด้วย Google"
                        )
                    }
                    </button>
                    <p className="register-option-title">
                        หรือ
                    </p>
                    <RegisterForm />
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