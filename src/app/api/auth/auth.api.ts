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

type RegisterFormData = {
    name: string,
    email: string,
    password: string
}

type RegisterErrors = {
    name?: string,
    email?: string,
    password?: string
}

export type RegisterError = Error & {
    status: number;
    errors?: RegisterErrors;
}

async function register(form: RegisterFormData): Promise<{ data: unknown }> {
    const response = await fetch(
        `${API_URL}/auth/register`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: form.name,
                email: form.email,
                password: form.password
            })
        }
    )

    const data = await response.json();

    if (!response.ok) {
        const error = new Error("ลงทะเบียนไม่สำเร็จ") as RegisterError;

        error.status = response.status;
        error.errors = data.errors;

        if (response.status === 409) {
            error.errors = {
                email: data.message
            };
        }

        throw error;
    }

    return data;
}

export { login, register };