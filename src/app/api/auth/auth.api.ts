const API_URL = import.meta.env.VITE_API_URL;

type LoginFormData = {
    email: string;
    password: string;
};

export type LoginError = Error & {
    status: number;
    retryAfter?: number;
};

async function login(form: LoginFormData): Promise<{ data: unknown }> {
    const response = await fetch(
        `${API_URL}/auth/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({
                email: form.email,
                password: form.password
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        const error = new Error(data.message) as LoginError;

        error.status = response.status;

        if (response.status === 429) {
            const retryAfter = response.headers.get("Retry-After");

            error.retryAfter = retryAfter
                ? Number(retryAfter)
                : undefined;
        }

        throw error;
    }

    return data;
}

export { login };