import { z } from 'zod';

function createUserProfileSchema() {
    return z.object({
        sex: z.string()
            .min(1, "กรุณาเลือกเพศ"),
        birth_date: z.string()
            .min(1, "กรุณาระบุวันเกิด"),
        weight_kg: z.coerce.number()
            .min(1, "น้ำหนักต้องอยู่ระหว่าง 1 ถึง 999 กก.")
            .max(999, "น้ำหนักต้องอยู่ระหว่าง 1 ถึง 999 กก."),
        height_cm: z.coerce.number()
            .min(1, "ส่วนสูงต้องอยู่ระหว่าง 1 ถึง 999 ซม.")
            .max(999, "ส่วนสูงต้องอยู่ระหว่าง 1 ถึง 999 ซม."),
        default_activity: z.string()
            .min(1, "กรุณาเลือกระดับกิจกรรม")
    });
}

export { createUserProfileSchema };