import { query } from "../lib/db.js";

async function createProfile(userId, data) {
    const statement = `
        INSERT INTO profiles (user_id, sex, birth_date, weight_kg, height_cm, default_activity)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING sex, birth_date, weight_kg, height_cm, default_activity;
    `;

    const values = [userId, data.sex, data.birthDate, data.weightKg, data.heightCm, data.defaultActivity];

    const response = await query(statement, values);

    return response.rows[0];
}

async function getProfile(userId) {
    const statement = `
        SELECT * FROM profiles WHERE user_id = $1 LIMIT 1;
    `;

    const response = await query(statement, [userId]);

    return response.rows[0];
}

export { createProfile, getProfile };