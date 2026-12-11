import { z } from "zod";

function loginSchema() {
    return z.object({
        email: z.string().min(1, "กรุณากรอกอีเมล").email("รูปแบบอีเมลไม่ถูกต้อง"),
        password: z.string().min(1, "กรุณากรอกรหัสผ่าน")
    });
}

function registerSchema() {
    return z.object({
        name: z.string().min(1, "กรุณากรอกชื่อผู้ใช้"),
        email: z.string().min(1, "กรุณากรอกอีเมล").email("รูปแบบอีเมลไม่ถูกต้อง เช่น name@example.com"),
        password: z.string()
            .min(1, "กรุณากรอกรหัสผ่าน")
            .min(8, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร")
    });
}

export { loginSchema, registerSchema };