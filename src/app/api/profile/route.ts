const API_URL = import.meta.env.VITE_API_URL;

type CreateProfileFormData = {
    sex: string,
    birth_date: string,
    weight_kg: string,
    height_cm: string,
    default_activity: string
};

type CreateProfileErrors = {
    sex?: string,
    birth_date?: string,
    weight_kg?: string,
    height_cm?: string,
    default_activity?: string
}

export type CreateProfileError = Error & {
    status: number;
    errors?: CreateProfileErrors;
};

async function createProfile(form: CreateProfileFormData): Promise<{ data: unknown }> {
    const response = await fetch(
        `${API_URL}/profile`,
        {
            method: "POST",
            headers: {
                "Content-Type": "Application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                sex: form.sex,
                birth_date: form.birth_date,
                weight_kg: form.weight_kg,
                height_cm: form.height_cm,
                default_activity: form.default_activity
            })
        }
    );
    
    const data = await response.json();

    if (!response.ok) {
        const error = new Error(data.message) as CreateProfileError;
        error.status = response.status;
        error.errors = data.errors;

        throw error;
    }

    return { data };
}

type getUserProfile = {
    sex: string,
    birth_date: string,
    weight_kg: string,
    height_cm: string,
    default_activity: string
};

type getUserProfileErrors = {
    sex?: string,
    birth_date?: string,
    weight_kg?: string,
    height_cm?: string,
    default_activity?: string
}

export type getUserProfileError = Error & {
    status?: number,
    errors?: getUserProfileErrors
}

async function getProfile(): Promise<{ data: getUserProfile | null }> {
    const response = await fetch(
        `${API_URL}/profile/me`,
        {
            method: "GET",
            headers: {
                "Content-Type": "Application/json"
            },
            credentials: "include"
        }
    );

    const data = await response.json();

    if (!response.ok) {
        const error = new Error(data.message) as getUserProfileError;
        error.status = response.status;
        error.errors = data.errors;

        throw error;
    }

    return { data: data.data };
}

export { createProfile, getProfile };