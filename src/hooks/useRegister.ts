import { useState } from "react";

function useRegister() {
    const [registerEmailForm, setRegisterEmailForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    return {
        registerEmailForm,
        setRegisterEmailForm
    };
}

export { useRegister };