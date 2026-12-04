import { useState } from "react";
import "./page.css";
import { LoginForm } from "../../../components/auth/LoginForm.tsx";
import { useNavigate } from "react-router";

function Login() {
    const [isLoginGoogle, setIsLoginGoogle] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="login-background">
            <div className="login-container">
                <div className="login-contents">
                    <p className="login-title">
                        เข้าสู่ระบบ
                    </p>
                    <p className="login-subtitle">
                        เพื่อบันทึกและดูประวัติของคุณ
                    </p>
                    <button className="login-with-google-button" 
                        onClick={() => setIsLoginGoogle(true)}
                        disabled={isLoginGoogle}>
                        {
                            isLoginGoogle ? (
                                <>
                                    <span className="login-with-google-spinner"></span>
                                    กำลังเชื่อมต่อกับ Google...
                                </>
                            ) : (
                                "ดำเนินการต่อด้วย Google"
                        )}
                    </button>
                    <p className="login-option-title">
                        หรือ
                    </p>
                    <LoginForm />
                    <p className="login-page-register-title">
                        ยังไม่มีบัญชี?
                        <button 
                            type="button" 
                            className="login-page-register-button"
                            onClick={() => navigate("/register")}>
                            สมัครสมาชิก
                        </button>
                    </p>
                    <hr className="login-page-divider" />
                    <p className="login-page-no-login">
                        <button className="login-page-no-login-button">
                            <u>
                                ใช้เครื่องคำนวณโดยไม่ต้องสมัคร (ไม่บันทึกข้อมูล)
                            </u>
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login;