import { createProfile, getProfile } from "../repositories/profile.repository.js";

async function createUserProfileController(req, res) {
    const userId = req.user.id;
    const { sex, 
            birth_date: birthDate, 
            weight_kg: weightKg, 
            height_cm: heightCm, 
            default_activity: defaultActivity
    } = req.body;

    const data = await createProfile(userId, 
        { 
            sex, 
            birthDate, 
            weightKg, 
            heightCm, 
            defaultActivity 
        });

    return res.status(201).json({
        "data": data
    });
}

async function getUserProfileController(req, res) {
    const userId = req.user.id;

    const data = await getProfile(userId);

    return res.status(200).json({
        "data": data ?? null
    });
}

export { createUserProfileController, getUserProfileController };