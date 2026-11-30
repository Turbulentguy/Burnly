import { z } from "zod";

function loginSchema() {
    return z.object({
        email: z.email(),
        password: z.string()
    });
}

export { loginSchema };