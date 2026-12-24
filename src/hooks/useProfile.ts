import { useState } from "react";

function useProfile() {
    const [userProfileForm, setUserProfileForm] = useState({
        sex: "",
        birth_date: "",
        weight_kg: "",
        height_cm: "",
        default_activity: ""
    });

    return {
        userProfileForm,
        setUserProfileForm
    };
}

export { useProfile };