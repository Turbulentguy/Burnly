import { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useLogin } from "../../hooks/useLogin.ts";
import { login, type LoginError } from "../../app/api/auth/auth.api.ts";
import { getProfile, type getUserProfileError } from "../../app/api/profile/route.ts";
import "../../app/public/login/page.css";
import { useNavigate } from "react-router-dom";

function LoginForm() {
    const { loginEmailForm, setLoginEmailForm } = useLogin();
    const [isLoginEmail, setIsLoginEmail] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);
    const [loginError, setLoginError] = useState("");
    const [rateLimitSeconds, setRateLimitSeconds] = useState(0);
    const [loginComplete, setLoginComplete] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (rateLimitSeconds <= 0) return;

        const timer = setTimeout(() => {
            setRateLimitSeconds((previous) => previous - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [rateLimitSeconds]);

    const minutes = Math.floor(rateLimitSeconds / 60);
    const seconds = rateLimitSeconds % 60;

    const countdown = `${minutes}:${String(seconds).padStart(2, "0")}`;

    function handleEmailLoginChange(event: React.ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;

        setLoginEmailForm((previousEmailForm) => ({
            ...previousEmailForm,
            [name]: value
        }));

        setLoginError("");
    }

    async function handleEmailLoginSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setIsLoginEmail(true);
        setLoginError("");

        try {
            await login(loginEmailForm);
            const { data } = await getProfile();
            setLoginComplete(true);

            if (data) {

            } else {
                navigate("/profile");
            }

        } catch (error) {
            if (error instanceof Error) {
                setLoginError(error.message);

                const loginAPIError = error as LoginError;

                if (loginAPIError.status === 429 && loginAPIError.retryAfter) {
                    setRateLimitSeconds(loginAPIError.retryAfter);
                }
            }
        } finally {
            setIsLoginEmail(false);
        }
    }

    return (
        <form onSubmit={handleEmailLoginSubmit}>
            <div className="email-login-container">
                <p className="login-with-email-email-title">
                    อีเมล
                </p>
                    <input 
                        name="email"
                        type="email" 
                        value={loginEmailForm.email}
                        onChange={handleEmailLoginChange}
                        className="login-with-email-email-input" 
                        placeholder="name@example.com"/>
                    <p className="login-with-email-password-title">
                        รหัสผ่าน
                    </p>
                    <div className="login-with-email-password-input-container">
                        <input 
                            name="password"
                            type={showPassword ? "text" : "password"} 
                            className="login-with-email-password-input"
                            value={loginEmailForm.password}
                            onChange={handleEmailLoginChange}
                            onFocus={() => setIsPasswordFocused(true)}
                            onBlur={() => setIsPasswordFocused(false)}/>
                        <button 
                            type="button"
                            className="login-with-email-password-icons"
                            onClick={() => setShowPassword(!showPassword)}>
                            {showPassword ? <EyeOff /> : <Eye />}
                        </button>
                    </div>
                    {
                        isPasswordFocused && (
                            <p className={`login-with-email-password-hint ${
                                loginEmailForm.password.length >= 8 ? "valid" : ""
                            }`}>
                                {
                                    loginEmailForm.password.length >= 8
                                        ? "✓ รหัสผ่านมีอย่างน้อย 8 ตัวอักษร"
                                        : `อย่างน้อย 8 ตัวอักษร (ตอนนี้ ${loginEmailForm.password.length})`
                                }
                            </p>
                        )
                    }
                    <button
                        type="button"
                        className="login-with-email-forget-password">
                        <u>
                            ลืมรหัสผ่าน?
                        </u>
                    </button>
                    {
                        loginError && (
                            <div className="login-error-message">
                                <span>!</span>
                                {loginError}
                            </div>
                        )
                    }
                    
                    <button 
                        type="submit"
                        className={`login-with-email-login-button 
                            ${isLoginEmail 
                                ? "loading"
                                : rateLimitSeconds > 0
                                    ? "rate-limited"
                                : loginComplete
                                    ? "completed"
                                    : ""}`} 
                        disabled={isLoginEmail || rateLimitSeconds > 0}>
                        {
                            isLoginEmail ? (
                                <>
                                    <span className="login-with-email-spinner"></span>
                                    กำลังเข้าสู่ระบบ...
                                </>
                            ) : rateLimitSeconds > 0 ? (
                                `ลองใหม่ได้ใน ${countdown}`
                            ) : loginComplete ? (
                                <>
                                    <span>✓</span>
                                    เข้าสู่ระบบแล้ว
                                </>
                            ) : (
                               "เข้าสู่ระบบ" 
                            )
                        }
                    </button>
            </div>
        </form>
    );
}

export { LoginForm };