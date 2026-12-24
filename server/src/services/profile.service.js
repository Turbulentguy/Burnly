import { createProfile, getProfile } from "../repositories/profile.repository";

async function createUserProfile(userId, data) {
    const profile = await getProfile(userId);

    if (profile) {
        const error = new Error("มีโปรไฟล์อยู่แล้ว หากต้องการแก้ไข ให้ไปที่เมนูโปรไฟล์");
        error.statusCode = 409;
        throw error;
    }

    const newProfile = await createProfile({
        user_id: userId,
        sex: data.sex,
        birth_day: data.birth_day,
        weight_kg: data.weight_kg,
        height_cm: data.height_cm,
        default_activity: data.default_activity
    });

    return {
        data: newProfile
    };
}

export { createUserProfile };