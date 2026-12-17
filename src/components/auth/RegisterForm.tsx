import { useState } from "react";
import { useRegister } from "../../hooks/useRegister.js";
import { Eye, EyeOff } from "lucide-react";
import "../../app/public/register/page.css";
import { register, type RegisterError } from "../../app/api/auth/auth.api.js";
import zxcvbn from "zxcvbn";
import { useNavigate } from "react-router-dom";

function RegisterForm() {
    type RegisterErrors = {
        name?: string,
        email?: string,
        password?: string
    };

    const { registerEmailForm, setRegisterEmailForm } = useRegister();
    const [showPassword, setShowPassword] = useState(true);
    const [isRegisterEmail, setIsRegisterEmail] = useState(false);
    const [registerErrors, setRegisterErrors] = useState<RegisterErrors>({});
    const [registerComplete, setRegisterComplete] = useState(false);
    const [isAgreementAccepted, setIsAgreementAccepted] = useState(false);
    const [agreementError, setAgreementError] = useState(false);
    const passwordStrength = zxcvbn(registerEmailForm.password);
    const passwordScore = passwordStrength.score;
    const navigate = useNavigate();

    function handleRegisterChange(event: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;

        setRegisterEmailForm((previousForm) => ({
            ...previousForm,
            [name]: value
        }));

        setRegisterErrors((previousErrors) => ({
            ...previousErrors,
            [name]: ""
        }));
    }

    async function handleRegisterSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!isAgreementAccepted) {
            setAgreementError(true);
            return;
        }
        
        setIsRegisterEmail(true);
        setRegisterErrors({});

        try {
            await register(registerEmailForm);
            setRegisterComplete(true);
            navigate("/login");
        } catch (error) {
            if (error instanceof Error) {
                const registerAPIError = error as RegisterError;
                setRegisterErrors(registerAPIError.errors ?? {});
            }
        } finally {
            setIsRegisterEmail(false);
        }
    }

    return (
        <form onSubmit={handleRegisterSubmit}>
            <div className="email-register-container">
                <p className="register-with-email-display-name-title">
                    ชื่อที่แสดง
                </p>
                <input 
                    type="text"
                    name="name"
                    value={registerEmailForm.name} 
                    onChange={handleRegisterChange}
                    disabled={isRegisterEmail || registerComplete}
                    className={`register-with-email-display-name-input
                        ${registerErrors.name ? "input-error" : ""}
                    `} />
                {
                    registerErrors.name && (
                        <div className="register-error-message">
                            <span>!</span>
                            {registerErrors.name}
                        </div>
                    )
                }
                <p className="register-with-email-email-title">
                    อีเมล
                </p>
                <input 
                    type="email"
                    name="email"
                    value={registerEmailForm.email}
                    onChange={handleRegisterChange}
                    disabled={isRegisterEmail || registerComplete}
                    className={`register-with-email-email-input
                        ${registerErrors.email ? "input-error" : ""}
                    `}
                    placeholder="name@example.com" />
                {
                    registerErrors.email && (
                        <div className="register-error-message">
                            <span>!</span>
                            {registerErrors.email}
                        </div>
                    )
                }
                <p className="register-with-email-password-title">
                    รหัสผ่าน (อย่างน้อย 8 ตัวอักษร)
                </p>
                <div className="register-with-email-password-container">
                    <input 
                        type={showPassword ? "password" : "text"} 
                        name="password"
                        value={registerEmailForm.password}
                        onChange={handleRegisterChange}
                        disabled={isRegisterEmail || registerComplete}
                        className={`register-with-email-password-input 
                            ${registerErrors.password ? "input-error" : ""}`}
                        />
                    <button 
                        type="button"
                        disabled={isRegisterEmail || registerComplete}
                        className="register-with-email-icon" 
                        onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <Eye /> : <EyeOff />}
                    </button>
                </div>
                <div className="register-password-strength-bar-description-container">
                    <div className="register-password-strength-bar-container">
                        {Array.from({ length: 4 }).map((_, index) => (
                            <div 
                                key={index} 
                                className={`register-password-strength-bar ${
                                    registerEmailForm.password.length > 0 && index < passwordScore
                                        ? passwordScore <= 2
                                            ? "weak"
                                            : passwordScore === 3
                                            ? "mid"
                                            : "strong"
                                        : ""
                                }`}
                            >    
                            </div>
                        ))}
                    </div>
                    <div className={`register-password-strength-description ${
                        registerEmailForm.password.length > 0
                            ? (passwordScore === 1 || passwordScore === 2)
                                ? "weak"
                                : passwordScore === 3
                                    ? "mid"
                                    : passwordScore === 4
                                        ? "strong"
                                        : ""
                            : ""
                    }`}>
                        {registerEmailForm.password.length > 0
                            ? (passwordScore === 1 || passwordScore === 2)
                                ? "อ่อน"
                                : passwordScore === 3
                                    ? "พอใช้"
                                    : passwordScore === 4
                                        ? "แข็งแรง"
                                        : ""
                            : ""
                        }
                    </div>
                </div>
                {
                    registerErrors.password && (
                        <div className="register-error-message">
                            <span>!</span>
                            {registerErrors.password}
                        </div>
                    )
                }
                <div className={`register-with-email-agreement ${agreementError ? "agreement-error" : ""}`}>
                    <input 
                        type="checkbox"
                        checked={isAgreementAccepted}
                        disabled={isRegisterEmail || registerComplete}
                        onChange={(event) => {
                            setIsAgreementAccepted(event.target.checked);
                            setAgreementError(false);
                        }}/>
                    <span>ฉันเข้าใจว่าข้อมูลน้ำหนักและสุขภาพของฉันจะถูกเก็บเป็นความลับ และลบได้ทุกเมื่อ</span>
                </div>
                {
                    agreementError && (
                        <div className="register-error-message">
                            <span>!</span>
                            กรุณายอมรับก่อนสมัครสมาชิก
                        </div>
                    )
                }

                <button 
                    type="submit"
                    className={`register-with-email-button 
                        ${isRegisterEmail ? 
                            "loading" 
                            : registerComplete ?
                            "completed"
                            : ""
                        }`
                    }
                    disabled={isRegisterEmail || registerComplete}>
                    {
                        isRegisterEmail ? (
                            <>
                                <span className="register-with-email-spinner"></span>
                                กำลังสมัครสมาชิก...
                            </>
                        ) : registerComplete ? (
                            <>
                                <span>✓</span>
                                สมัครสมาชิกสำเร็จ
                            </>
                        ) : (
                            "สมัครสมาชิก"
                        )
                    }
                </button>
                {
                    registerComplete && (
                        <p className="register-with-email-complete-message">
                            กำลังพาไปหน้า{" "}<strong>ตั้งค่าโปรไฟล์</strong>{" "}เพื่อกรอกเพศ วันเกิด และส่วนสูง
                        </p>
                    )
                }
            </div>
        </form>
    )
}

export { RegisterForm };