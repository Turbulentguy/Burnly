import { useState } from "react";

function useLogin() {
    const [loginEmailForm, setLoginEmailForm] = useState({
        email: '',
        password: ''
    });

    return {
        loginEmailForm,
        setLoginEmailForm
    };
}

export { useLogin };