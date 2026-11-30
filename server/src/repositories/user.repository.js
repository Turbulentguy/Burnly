import { query } from "../lib/db.js";

async function createUser(data) {
    const statement = `
        INSERT INTO users (email, name, image, password_hash) 
        VALUES ($1, $2, $3, $4)
        RETURNING *;
    `;

    const values = [data.email, data.name, data.image, data.passwordHash];

    const response =  await query(statement, values);

    return response.rows[0];
}

async function findUserByEmail(email) {
    const statement = `
        SELECT * FROM users WHERE email = $1 LIMIT 1;
    `;

    const response = await query(statement, [email]);

    return response.rows[0];
}

async function findUserById(id) {
    const statement = `
        SELECT * FROM users WHERE id = $1 LIMIT 1;
    `;

    const response = await query(statement, [id]);

    return response.rows[0];
}

export { createUser, findUserByEmail, findUserById };
