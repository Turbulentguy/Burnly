import { z } from "zod";

function loginSchema() {
    return z.object({
        email: z.string().min(1, "กรุณากรอกอีเมล").email("รูปแบบอีเมลไม่ถูกต้อง"),
        password: z.string().min(1, "กรุณากรอกรหัสผ่าน")
    });
}

export { loginSchema };